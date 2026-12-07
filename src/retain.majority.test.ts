import { describe, expect, it } from "vitest";
import {
  isMajorityRetention,
  isPartialRetention,
  returned,
} from "./retain";

describe("isMajorityRetention", () => {
  it("is true at exactly half and false below", () => {
    const half = [
      { name: "alice", last: 100 },
      { name: "bob", last: 50 },
    ];
    expect(returned(half, 75)).toEqual({
      ok: true,
      returned: 1,
      total: 2,
      bps: 5000,
    });
    expect(isMajorityRetention(half, 75)).toEqual({ ok: true, majority: true });
    expect(isPartialRetention(half, 75)).toEqual({ ok: true, partial: true });

    const none = [
      { name: "alice", last: 10 },
      { name: "bob", last: 20 },
    ];
    expect(isMajorityRetention(none, 75)).toEqual({ ok: true, majority: false });
  });
});
