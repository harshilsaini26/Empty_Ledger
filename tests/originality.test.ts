import { describe, expect, it } from "vitest";
import { sharedRuns } from "../lib/map/originality";

describe("sharedRuns", () => {
  it("finds a 10-word overlap regardless of case and punctuation", () => {
    const theirs = "The time value of money is the idea that money today is worth more than money later.";
    const ours = "Put simply, money today is worth more than money later, because it can earn.";
    expect(sharedRuns(ours, theirs, 8)).toEqual(["money today is worth more than money later"]);
    expect(sharedRuns(ours, theirs, 10)).toEqual([]);
  });
});
