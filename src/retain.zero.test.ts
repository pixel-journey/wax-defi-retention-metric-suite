import { describe, expect, it } from "vitest";
import { isFullRetention, isZeroRetention, returned } from "./retain";

describe("isZeroRetention", () => {
  it("is true when no last is at or after since", () => {
    const rows = [
      { name: "alice", last: 10 },
      { name: "bob", last: 20 },
    ];
    expect(returned(rows, 100)).toEqual({ ok: true, returned: 0, total: 2, bps: 0 });
    expect(isZeroRetention(rows, 100)).toEqual({ ok: true, zero: true });
    expect(is(isFullRetention(rows, 100)).toEqual({ ok: true, full: false });
  });
});
