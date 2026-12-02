import React, { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { nlDate, nlDayStart } from "@/lib/omzet";

/** Weekgrenzen [maandag 00:00 NL, volgende maandag 00:00 NL) in Europe/Amsterdam. */
export function getAmsterdamWeekBounds(now: Date = new Date()) {
  const [y, m, d] = nlDate(now).split("-").map(Number);
  const dayOfWeek = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0=zo, 1=ma..6=za
  const daysSinceMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;

  const mondayUtc = new Date(Date.UTC(y, m - 1, d - daysSinceMonday));
  const sundayUtc = new Date(Date.UTC(y, m - 1, d - daysSinceMonday + 6));
  const nextMondayUtc = new Date(Date.UTC(y, m - 1, d - daysSinceMonday + 7));

  const startDay = mondayUtc.toISOString().slice(0, 10);
  const endDay = sundayUtc.toISOString().slice(0, 10);
  const nextWeekStartDay = nextMondayUtc.toISOString().slice(0, 10);

  return {
    startDay,
    endDay,
    startIso: nlDayStart(startDay),
    endExclusiveIso: nlDayStart(nextWeekStartDay),
    startLabel: mondayUtc.toLocaleDateString("nl-NL", { timeZone: "UTC", day: "numeric", month: "short" }),
    endLabel: sundayUtc.toLocaleDateString("nl-NL", { timeZone: "UTC", day: "numeric", month: "short" }),
  };
}

interface WeeklySalesData {
  id: string;
  salesperson_id: string;
  salesperson_name: string;
  week_start_date: string;
  week_end_date: string;
  b2b_sales: number;
  b2c_sales: number;
  total_sales: number;
}

const WeeklySalesLeaderboard = () => {
  const queryClient = useQueryClient();
  
  const { data: weeklyStats, isLoading } = useQuery({
    queryKey: ["weeklySalesLeaderboard"],
    queryFn: async (): Promise<WeeklySalesData[]> => {
      // Bereken huidige week in Europe/Amsterdam [maandag 00:00, volgende maandag 00:00)
      const { startDay, endDay, startIso, endExclusiveIso } = getAmsterdamWeekBounds();

      console.log('📊 Fetching weekly sales for:', {
        start: startIso,
        end: endExclusiveIso
      });

      // Include afgeleverd to get complete picture - will categorize by salesType
      const { data: vehicles, error } = await supabase
        .from('vehicles')
        .select(`
          id,
          status,
          sold_date,
          sold_by_user_id,
          details
        `)
        .not('sold_date', 'is', null)
        .in('status', ['verkocht_b2b', 'verkocht_b2c', 'afgeleverd'])
        .not('sold_by_user_id', 'is', null)
        .gte('sold_date', startIso)
        .lt('sold_date', endExclusiveIso);

      if (error) {
        console.error("❌ Error fetching vehicles:", error);
        throw error;
      }

      console.log(`✅ Found ${vehicles?.length || 0} vehicles sold this week`);

      // Groepeer per verkoper
      const salespersonMap = new Map<string, WeeklySalesData>();
      
      // Fetch profile data separately to avoid foreign key errors
      const userIds = [...new Set(vehicles?.map(v => v.sold_by_user_id).filter((id): id is string => Boolean(id)))];
      const profilesRes = userIds.length
        ? await supabase
            .from('profiles')
            .select('id, first_name, last_name, email')
            .in('id', userIds)
        : null;

      const profileMap = new Map(profilesRes?.data?.map(p => [p.id, p] as const) || []);

      vehicles?.forEach((vehicle) => {
        const sellerId = vehicle.sold_by_user_id;
        if (!sellerId) return;

        const profile = profileMap.get(sellerId);
        
        // Bepaal de naam van de verkoper
        let salespersonName = 'Onbekende verkoper';
        if (profile) {
          if (profile.first_name && profile.last_name) {
            salespersonName = `${profile.first_name} ${profile.last_name}`;
          } else if (profile.email) {
            salespersonName = profile.email;
          }
        }
        
        // Fallback naar details als profile niet beschikbaar is
        if (salespersonName === 'Onbekende verkoper' && vehicle.details) {
          const details = vehicle.details as any;
          if (details.salespersonName) {
            salespersonName = details.salespersonName;
          }
        }
        
        if (!salespersonMap.has(sellerId)) {
          salespersonMap.set(sellerId, {
            id: sellerId,
            salesperson_id: sellerId,
            salesperson_name: salespersonName,
            week_start_date: startDay,
            week_end_date: endDay,
            b2b_sales: 0,
            b2c_sales: 0,
            total_sales: 0
          });
        }
        
        const salesperson = salespersonMap.get(sellerId)!;
        
        // CORRECT B2B/B2C logic: check salesType for afgeleverd vehicles
        const details = vehicle.details as any;
        const salesType = details?.salesType;
        const isB2B = vehicle.status === 'verkocht_b2b' || 
                      (vehicle.status === 'afgeleverd' && salesType === 'b2b');
        const isB2C = vehicle.status === 'verkocht_b2c' || 
                      (vehicle.status === 'afgeleverd' && (salesType === 'b2c' || !salesType));
        
        if (isB2B) {
          salesperson.b2b_sales++;
        } else if (isB2C) {
          salesperson.b2c_sales++;
        }
        
        salesperson.total_sales++;
      });

      // Converteer naar array en sorteer op total_sales (desc), dan b2c_sales (desc)
      const result = Array.from(salespersonMap.values())
        .sort((a, b) => {
          if (b.total_sales !== a.total_sales) {
            return b.total_sales - a.total_sales;
          }
          return b.b2c_sales - a.b2c_sales;
        });

      console.log('📈 Weekly sales result:', result);
      
      return result;
    },
    staleTime: 60 * 1000, // Consider data fresh for 60 seconds
    refetchInterval: 60 * 1000, // Refetch every 60 seconds (reduced from 30s)
  });

  // Real-time updates voor directe feedback
  useEffect(() => {
    const channel = supabase
      .channel('weekly-sales-updates')
      .on(
        'postgres_changes',
        {
          event: '*', // INSERT, UPDATE, DELETE
          schema: 'public',
          table: 'vehicles',
          filter: 'status=in.(verkocht_b2b,verkocht_b2c,afgeleverd)'
        },
        (payload) => {
          console.log('🔔 Vehicle sale changed:', payload);
          queryClient.invalidateQueries({ queryKey: ["weeklySalesLeaderboard"] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />;
      default:
        return <span className="h-5 w-5 flex items-center justify-center text-sm font-bold text-muted-foreground">{rank}</span>;
    }
  };

  const getRankBadgeColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-400 to-yellow-600 text-white shadow-lg";
      case 2:
        return "bg-gradient-to-r from-gray-300 to-gray-500 text-white";
      case 3:
        return "bg-gradient-to-r from-amber-400 to-amber-600 text-white";
      default:
        return "bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800";
    }
  };

  const getCurrentWeekRange = () => {
    const { startLabel, endLabel } = getAmsterdamWeekBounds();
    return { start: startLabel, end: endLabel };
  };

  const weekRange = getCurrentWeekRange();

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Wekelijkse Verkoop Ranglijst
          </CardTitle>
          <CardDescription>Laden...</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card className="min-w-0 lg:col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Wekelijkse Verkoop Ranglijst
        </CardTitle>
        <CardDescription>
          Week van {weekRange.start} - {weekRange.end} • Reset elke maandag 08:00
        </CardDescription>
      </CardHeader>
      <CardContent>
        {weeklyStats && weeklyStats.length > 0 ? (
          <div className="space-y-3">
            {weeklyStats.map((salesperson, index) => {
              const rank = index + 1;
              const isWinner = rank === 1;
              
              return (
                <div
                  key={salesperson.id}
                  className={cn(
                    "flex items-center justify-between p-4 rounded-lg border transition-all duration-200",
                    isWinner 
                      ? "bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200 shadow-md" 
                      : "bg-muted/30 hover:bg-muted/50"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "flex items-center justify-center w-8 h-8 rounded-full",
                      isWinner ? "bg-yellow-100" : "bg-background"
                    )}>
                      {getRankIcon(rank)}
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-foreground">
                          {salesperson.salesperson_name}
                        </span>
                        {isWinner && (
                          <Badge className={getRankBadgeColor(rank)}>
                            🏆 #1 Verkoper
                          </Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Rangpositie #{rank}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6 text-right">
                    <div className="text-center">
                      <div className="text-sm font-medium text-blue-600">
                        {salesperson.b2b_sales}
                      </div>
                      <div className="text-xs text-muted-foreground">B2B</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-sm font-medium text-green-600">
                        {salesperson.b2c_sales}
                      </div>
                      <div className="text-xs text-muted-foreground">B2C</div>
                    </div>
                    
                    <div className="text-center">
                      <div className={cn(
                        "text-lg font-bold",
                        isWinner ? "text-yellow-600" : "text-foreground"
                      )}>
                        {salesperson.total_sales}
                      </div>
                      <div className="text-xs text-muted-foreground">Totaal</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8">
            <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              Nog geen verkopen deze week. De competitie kan beginnen! 🚀
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default WeeklySalesLeaderboard;