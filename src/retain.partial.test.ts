import { describe, expect, it } from "vitest";
import { isFullRetention, isPartialRetention, isZeroRetention, returned } from "./retain";

describe("isPartialRetention", () => {
  it("is true for 7 of 10", () => {
    const rows = [
      { name: "a", last: 100 },
      { name: "b", last: 100 },
      { name: "c", last: 100 },
      { name: "d", last: 100 },
      { name: "e", last: 100 },
      { name: "f", last: 100 },
      { name: "g", last: 100 },
      { name: "h", last: 50 },
      { name: "i", last: 50 },
      { name: "j", last: 50 },
    ];
    expect(returned(rows, 100)).toEqual({ ok: true, returned: 7, total: 10, bps: 7000 });
    expect(isPartialRetention(rows, 100)).toEqual({ ok: true, partial: true });
    expect(isFullRetention(rows, 100)).toEqual({ ok: true, full: false });
    expect(isZeroRetention(rows, 100)).toEqual({ ok: true, zero: false });
  });
});
