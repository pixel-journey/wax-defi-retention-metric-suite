import { describe, expect, it } from "vitest";
import { isFullRetention, isMajorityRetention, isPartialRetention, returned } from "./retain";

describe("half is both a majority and a partial return", () => {
  it("1 of 2 is majority and partial; 1 of 3 is only partial; 2 of 2 is not partial", () => {
    const half = [
      { name: "alice", last: 100 },
      { name: "bob", last: 50 },
    ];
    expect(returned(half, 75)).toEqual({ ok: true, returned: 1, total: 2, bps: 5000 });
    expect(isMajorityRetention(half, 75)).toEqual({ ok: true, majority: true });
    expect(isPartialRetention(half, 75)).toEqual({ ok: true, partial: true });
    expect(isFullRetention(half, 75)).toEqual({ ok: true, full: false });

    const third = [
      { name: "alice", last: 100 },
      { name: "bob", last: 50 },
      { name: "carol", last: 50 },
    ];
    expect(returned(third, 75)).toEqual({ ok: true, returned: 1, total: 3, bps: 3333 });
    expect(isMajorityRetention(third, 75)).toEqual({ ok: true, majority: false });
    expect(isPartialRetention(third, 75)).toEqual({ ok: true, partial: true });

    const both = [
      { name: "alice", last: 100 },
      { name: "bob", last: 100 },
    ];
    expect(isMajorityRetention(both, 75)).toEqual({ ok: true, majority: true });
    expect(isPartialRetention(both, 75)).toEqual({ ok: true, partial: false });
    expect(isFullRetention(both, 75)).toEqual({ ok: true, full: true });
  });
});
