import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";
import { nl } from "date-fns/locale";
import { monthKeyOf, nlDate, nlDayStart } from "@/lib/omzet";

const PAGE_SIZE = 1000;

export interface MonthlySaleRow {
  status: string;
  sold_date: string | null;
  details: unknown;
}

export interface MonthlySalesPoint {
  monthKey: string;
  month: string;
  b2b: number;
  b2c: number;
  total: number;
}

/** Jaargrenzen [1 jan 00:00 NL, 1 jan volgend jaar 00:00 NL) als UTC ISO-strings. */
export function getAmsterdamYearBounds(now: Date = new Date()) {
  const year = Number(nlDate(now).slice(0, 4));
  return {
    year,
    yearStart: nlDayStart(`${year}-01-01`),
    yearEnd: nlDayStart(`${year + 1}-01-01`),
  };
}

/** Groepeer verkochte voertuigen op unieke yyyy-MM key in Europe/Amsterdam. */
export function aggregateMonthlySales(year: number, vehicles: MonthlySaleRow[]): MonthlySalesPoint[] {
  const months = Array.from({ length: 12 }, (_, idx) => ({
    monthKey: `${year}-${String(idx + 1).padStart(2, "0")}`,
    label: format(new Date(year, idx, 1), "MMM", { locale: nl }),
  }));

  const buckets = new Map<string, { b2b: number; b2c: number }>(
    months.map((m) => [m.monthKey, { b2b: 0, b2c: 0 }])
  );

  for (const v of vehicles) {
    if (!v.sold_date) continue;
    const bucket = buckets.get(monthKeyOf(v.sold_date));
    if (!bucket) continue;

    const salesType = (v.details as { salesType?: string } | null)?.salesType;
    if (v.status === "verkocht_b2b" || (v.status === "afgeleverd" && salesType === "b2b")) {
      bucket.b2b += 1;
    } else if (
      v.status === "verkocht_b2c" ||
      (v.status === "afgeleverd" && (!salesType || salesType === "b2c"))
    ) {
      bucket.b2c += 1;
    }
  }

  return months.map(({ monthKey, label }) => {
    const bucket = buckets.get(monthKey)!;
    return {
      monthKey,
      month: label,
      b2b: bucket.b2b,
      b2c: bucket.b2c,
      total: bucket.b2b + bucket.b2c,
    };
  });
}

export const useMonthlySalesData = () => {
  return useQuery({
    queryKey: ["monthly-sales"],
    queryFn: async () => {
      const { year, yearStart, yearEnd } = getAmsterdamYearBounds();

      // Paginate to avoid PostgREST's 1000-row cap on full-year sales (>1000 vehicles/year)
      const vehicles: MonthlySaleRow[] = [];
      for (let from = 0; ; from += PAGE_SIZE) {
        const { data, error } = await supabase
          .from("vehicles")
          .select("status, sold_date, details")
          .not("sold_date", "is", null)
          .in("status", ["verkocht_b2b", "verkocht_b2c", "afgeleverd"])
          .gte("sold_date", yearStart)
          .lt("sold_date", yearEnd)
          .order("id", { ascending: true })
          .range(from, from + PAGE_SIZE - 1);

        if (error) throw error;
        if (!data || data.length === 0) break;
        vehicles.push(...data);
        if (data.length < PAGE_SIZE) break;
      }

      const monthlyData = aggregateMonthlySales(year, vehicles);
      console.log("📊 Monthly sales data:", { year, rows: vehicles.length, monthlyData });
      return monthlyData;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    refetchInterval: false, // No auto-refetch
    refetchOnWindowFocus: false,
  });
};
