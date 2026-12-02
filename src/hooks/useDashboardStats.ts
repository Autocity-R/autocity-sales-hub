import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { nlDate, nlDayStart } from "@/lib/omzet";

/** Maandgrenzen [start, volgende maand start) in Europe/Amsterdam als UTC ISO-strings. */
export function getAmsterdamMonthBounds(now: Date = new Date()) {
  const [y, m] = nlDate(now).split("-").map(Number);
  const startDay = `${y}-${String(m).padStart(2, "0")}-01`;
  const nextYear = m === 12 ? y + 1 : y;
  const nextMonth = m === 12 ? 1 : m + 1;
  const endDay = `${nextYear}-${String(nextMonth).padStart(2, "0")}-01`;
  return {
    monthStart: nlDayStart(startDay),
    monthEnd: nlDayStart(endDay),
  };
}

export const useDashboardStats = () => {
  return useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: async () => {
      const { monthStart, monthEnd } = getAmsterdamMonthBounds();

      // Voertuigen binnen (pure voorraadstatus, matcht Voorraad-scherm)
      const { count: voorraadCount } = await supabase
        .from("vehicles")
        .select("*", { count: "exact", head: true })
        .eq("status", "voorraad");

      // Voertuigen onderweg (in transport menu, nog niet binnengemeld)
      const { count: transportCount } = await supabase
        .from("vehicles")
        .select("*", { count: "exact", head: true })
        .contains("details", { transportStatus: "onderweg" })
        .neq("status", "afgeleverd")
        .neq("status", "extern");

      // Openstaande garantieclaims
      const { count: garantieCount } = await supabase
        .from("warranty_claims")
        .select("*", { count: "exact", head: true })
        .neq("claim_status", "resolved");

      // Verkocht deze maand
      const { count: verkochtCount } = await supabase
        .from("vehicles")
        .select("*", { count: "exact", head: true })
        .not("sold_date", "is", null)
        .in("status", ["verkocht_b2b", "verkocht_b2c", "afgeleverd"])
        .gte("sold_date", monthStart)
        .lt("sold_date", monthEnd);

      const result = {
        voorraad: voorraadCount || 0,
        transport: transportCount || 0,
        garantie: garantieCount || 0,
        verkocht: verkochtCount || 0,
      };
      console.log("📊 Dashboard stats:", { ...result, monthStart, monthEnd });
      return result;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    refetchInterval: false, // No auto-refetch
    refetchOnWindowFocus: false,
  });
};
