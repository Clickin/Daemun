import { describe, expect, it } from "vitest";

import { chartDomain } from "./chart-domain";

describe("Glances chart bounds", () => {
  it("uses the observed domain without valid bounds", () => {
    expect(chartDomain([-10, 50], undefined, "auto")).toEqual([-10, 50]);
    expect(chartDomain([-10, 50], 20, 10)).toEqual([-10, 50]);
  });

  it("accepts numeric configuration strings and one-sided bounds", () => {
    expect(chartDomain([0, 50], "-20", "100")).toEqual([-20, 100]);
    expect(chartDomain([-10, 50], undefined, 100)).toEqual([0, 100]);
    expect(chartDomain([0, 50], 10)).toEqual([10, 50]);
  });
});
