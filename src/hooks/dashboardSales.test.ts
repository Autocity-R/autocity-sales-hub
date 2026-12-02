import { describe, expect, it } from "vitest";
import { getAmsterdamMonthBounds } from "./useDashboardStats";
import { aggregateMonthlySales, getAmsterdamYearBounds, type MonthlySaleRow } from "./useMonthlySalesData";
import { getAmsterdamWeekBounds } from "@/components/dashboard/WeeklySalesLeaderboard";
import { fetchAllPages } from "@/lib/fetchAllPages";

describe("Dashboard Amsterdam timezone bounds & monthly aggregation", () => {
  it("computes winter CET month bounds [Dec 1 00:00+01, Jan 1 00:00+01)", () => {
    // 2026-12-01 00:30 Amsterdam = 2026-11-30T23:30:00Z
    const { monthStart, monthEnd } = getAmsterdamMonthBounds(new Date("2026-11-30T23:30:00Z"));
    expect(monthStart).toBe("2026-11-30T23:00:00.000Z");
    expect(monthEnd).toBe("2026-12-31T23:00:00.000Z");
  });

  it("computes summer CEST month bounds [Jul 1 00:00+02, Aug 1 00:00+02)", () => {
    const { monthStart, monthEnd } = getAmsterdamMonthBounds(new Date("2026-07-15T12:00:00Z"));
    expect(monthStart).toBe("2026-06-30T22:00:00.000Z");
    expect(monthEnd).toBe("2026-07-31T22:00:00.000Z");
  });

  it("computes Amsterdam year bounds across CET boundary", () => {
    const { year, yearStart, yearEnd } = getAmsterdamYearBounds(new Date("2026-12-02T20:52:00Z"));
    expect(year).toBe(2026);
    expect(yearStart).toBe("2025-12-31T23:00:00.000Z");
    expect(yearEnd).toBe("2026-12-31T23:00:00.000Z");
  });

  it("computes Amsterdam week bounds [Mon 00:00 NL, next Mon 00:00 NL) including midnight edge", () => {
    // Wed 2 Dec 2026 21:52 Amsterdam -> Mon 30 Nov .. Sun 6 Dec
    const w = getAmsterdamWeekBounds(new Date("2026-12-02T20:52:00Z"));
    expect(w.startDay).toBe("2026-11-30");
    expect(w.endDay).toBe("2026-12-06");
    expect(w.startIso).toBe("2026-11-29T23:00:00.000Z");
    expect(w.endExclusiveIso).toBe("2026-12-06T23:00:00.000Z");

    // Mon 7 Dec 2026 00:15 Amsterdam (Sun 23:15 UTC) must roll into next week
    const nextW = getAmsterdamWeekBounds(new Date("2026-12-06T23:15:00Z"));
    expect(nextW.startDay).toBe("2026-12-07");
    expect(nextW.endDay).toBe("2026-12-13");
  });

  it("groups monthly sales by yyyy-MM in Amsterdam time and splits B2B/B2C accurately", () => {
    const rows = [
      // 2026-12-01 00:30 Amsterdam (= 2026-11-30T23:30:00Z) -> must count in 2026-12, NOT 2026-11
      { status: "verkocht_b2c", sold_date: "2026-11-30T23:30:00Z", details: null },
      { status: "verkocht_b2b", sold_date: "2026-12-01T14:00:00Z", details: null },
      // 2026-11-30 23:30 Amsterdam (= 2026-11-30T22:30:00Z) -> must count in 2026-11
      { status: "afgeleverd", sold_date: "2026-11-30T22:30:00Z", details: { salesType: "b2b" } },
      { status: "afgeleverd", sold_date: "2026-11-15T10:00:00Z", details: null },
      // Previous year same month name must NOT collide into 2026-11
      { status: "afgeleverd", sold_date: "2025-11-15T10:00:00Z", details: { salesType: "b2c" } },
    ];

    const res = aggregateMonthlySales(2026, rows);
    const nov = res.find((m) => m.monthKey === "2026-11")!;
    const dec = res.find((m) => m.monthKey === "2026-12")!;

    expect(nov.b2b).toBe(1);
    expect(nov.b2c).toBe(1);
    expect(nov.total).toBe(2);

    expect(dec.b2b).toBe(1);
    expect(dec.b2c).toBe(1);
    expect(dec.total).toBe(2);
  });

  it("fetches beyond Supabase's 1000-row cap via fetchAllPages so late-year sales are not truncated", async () => {
    const allRows: MonthlySaleRow[] = [
      ...Array.from({ length: 995 }, () => ({ status: "verkocht_b2c", sold_date: "2026-06-15T10:00:00Z", details: null })),
      ...Array.from({ length: 34 }, () => ({ status: "verkocht_b2b", sold_date: "2026-11-15T10:00:00Z", details: null })),
      ...Array.from({ length: 49 }, () => ({ status: "afgeleverd", sold_date: "2026-11-20T10:00:00Z", details: { salesType: "b2c" } })),
      ...Array.from({ length: 2 }, () => ({ status: "verkocht_b2b", sold_date: "2026-12-01T10:00:00Z", details: null })),
      ...Array.from({ length: 2 }, () => ({ status: "verkocht_b2c", sold_date: "2026-12-02T10:00:00Z", details: null })),
    ];
    expect(allRows).toHaveLength(1082);

    const pagesRequested: Array<[number, number]> = [];
    const fetched = await fetchAllPages<MonthlySaleRow>(async (from, to) => {
      pagesRequested.push([from, to]);
      return { data: allRows.slice(from, to + 1), error: null };
    });

    expect(pagesRequested).toEqual([
      [0, 999],
      [1000, 1999],
    ]);
    expect(fetched).toHaveLength(1082);

    const res = aggregateMonthlySales(2026, fetched);
    expect(res.find((m) => m.monthKey === "2026-11")).toMatchObject({ b2b: 34, b2c: 49, total: 83 });
    expect(res.find((m) => m.monthKey === "2026-12")).toMatchObject({ b2b: 2, b2c: 2, total: 4 });
  });
});