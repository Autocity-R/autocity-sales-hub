import { describe, expect, it } from "vitest";
import { getAmsterdamMonthBounds } from "./useDashboardStats";
import { aggregateMonthlySales, getAmsterdamYearBounds } from "./useMonthlySalesData";
import { getAmsterdamWeekBounds } from "@/components/dashboard/WeeklySalesLeaderboard";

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
});