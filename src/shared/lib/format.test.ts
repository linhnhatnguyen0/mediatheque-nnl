import { describe, expect, test } from "vitest";
import { addDays, daysUntil, formatDate, formatDueIn, toIsoDate } from "./format.ts";

const today = new Date(2026, 11, 7, 10, 0);

describe("format", () => {
  test("formatDate", () => {
    expect(formatDate("2026-12-09")).toBe("9 décembre 2026");
  });

  test("daysUntil", () => {
    expect(daysUntil("2026-12-21", today)).toBe(14);
    expect(daysUntil("2026-12-02", today)).toBe(-5);
  });

  test("formatDueIn", () => {
    expect(formatDueIn("2026-12-08", today)).toBe("demain");
    expect(formatDueIn("2026-12-21", today)).toBe("dans 14 jours");
    expect(formatDueIn("2026-12-04", today)).toBe("il y a 3 jours");
  });

  test("addDays ne modifie pas sa date", () => {
    const start = new Date(2026, 11, 7);
    const result = addDays(start, 21);
    expect(start).toEqual(new Date(2026, 11, 7));
    expect(result).not.toBe(start);
    expect(toIsoDate(result)).toBe("2026-12-28");
  });

  test("toIsoDate à 0 h 30 reste le même jour local", () => {
    expect(toIsoDate(new Date(2026, 0, 1, 0, 30))).toBe("2026-01-01");
  });
});
