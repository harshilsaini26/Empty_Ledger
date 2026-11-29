import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DcfSandbox } from "../components/node/sandbox/DcfSandbox";
import { axisUsd } from "../lib/map/sandbox";
import { bondPrice, bondSummary, compoundingSummary, dcfGrid, dcfSummary, dcfValue, futureValue, growthPath, priceYieldCurve, SANDBOX_DEFAULTS } from "../lib/map/sandbox";
import { nodeById } from "../content/map";

describe("compounding sandbox", () => {
  it("matches hand-worked values", () => {
    expect(futureValue(1000, 0.07, 30, 1)).toBeCloseTo(7612.26, 2);
    expect(futureValue(1000, 0.07, 30, 4)).toBeCloseTo(8019.18, 2);
    expect(futureValue(1000, 0.07, 30, 12)).toBeCloseTo(8116.5, 1);
  });
  it("stays flat at 0% and stays finite at daily compounding", () => {
    expect(futureValue(1000, 0, 30, 1)).toBe(1000);
    const daily = futureValue(1000, 0.07, 30, 365);
    expect(Number.isFinite(daily)).toBe(true);
    expect(daily).toBeGreaterThan(futureValue(1000, 0.07, 30, 12));
  });
  it("draws one point a year from the starting amount", () => {
    const p = growthPath(1000, 0.07, 30, 1);
    expect(p).toHaveLength(31);
    expect(p[0]).toEqual({ year: 0, value: 1000 });
    expect(p[30].value).toBeCloseTo(7612.26, 2);
  });
  it("says the point in words", () => {
    expect(compoundingSummary(SANDBOX_DEFAULTS.compounding)).toBe(
      "$1,000.00 at 7.0% a year, added once a year, grows to $7,612.26 after 30 years. $6,612.26 of that is interest.",
    );
  });
});

describe("bond sandbox", () => {
  it("matches the star's own prices", () => {
    expect(bondPrice(1000, 0.05, 3, 0.06)).toBeCloseTo(973.27, 2);
    expect(bondPrice(1000, 0.05, 3, 0.04)).toBeCloseTo(1027.75, 2);
    expect(bondPrice(1000, 0.05, 10, 0.06)).toBeCloseTo(926.4, 1);
  });
  it("prices at par when the yield equals the coupon, and at the sum of payments at 0%", () => {
    expect(bondPrice(1000, 0.05, 3, 0.05)).toBeCloseTo(1000, 6);
    expect(bondPrice(1000, 0.05, 3, 0)).toBeCloseTo(1150, 6);
  });
  it("draws a falling curve across the yield range", () => {
    const c = priceYieldCurve(1000, 0.05, 3);
    expect(c[0].yld).toBe(0.005);
    expect(c[c.length - 1].yld).toBe(0.12);
    expect(c.every((p, i) => i === 0 || p.price < c[i - 1].price)).toBe(true);
  });
  it("says the point in words", () => {
    expect(bondSummary(SANDBOX_DEFAULTS["bond-price-yield"])).toBe(
      "A 3-year bond paying a 5.0% coupon is worth $973.27 when buyers want 6.0%. That is below $1,000, because buyers want more than the coupon pays.",
    );
  });
});

describe("DCF sandbox", () => {
  it("matches the star's own value", () => {
    expect(dcfValue([100, 110, 120], 0.1, 0.03)).toBeCloseTo(1598.58, 2);
    expect(dcfValue([100, 110, 120], 0.12, 0.02)).toBeCloseTo(1133.61, 2);
  });
  it("returns null when the discount rate is at or below growth", () => {
    expect(dcfValue([100, 110, 120], 0.05, 0.05)).toBeNull();
    expect(dcfValue([100, 110, 120], 0.04, 0.06)).toBeNull();
  });
  it("builds a 5 by 5 grid centred on the current pair, with no infinite or negative cells", () => {
    const g = dcfGrid([100, 110, 120], 0.06, 0.05);
    expect(g).toHaveLength(5);
    expect(g.every((row) => row.length === 5)).toBe(true);
    expect(g[2][2]).toMatchObject({ r: 0.06, g: 0.05 });
    const cells = g.flat();
    expect(cells.some((c) => c.value === null)).toBe(true);
    expect(cells.every((c) => c.value === null || (Number.isFinite(c.value) && c.value > 0))).toBe(true);
  });
  it("says the point in words", () => {
    expect(dcfSummary(SANDBOX_DEFAULTS["dcf-sensitivity"])).toBe(
      "At a 10.0% discount rate and 3.0% growth, the company is worth $1,598.58 million. A higher discount rate or lower growth makes it worth less.",
    );
  });
});

describe("sandbox defaults", () => {
  it("open on each star's own Work it numbers", () => {
    const c = SANDBOX_DEFAULTS.compounding;
    const comp = nodeById("compounding")!;
    expect(comp.work.sandbox).toBe("compounding");
    expect(futureValue(c.amount, c.rate, c.years, c.perYear)).toBeCloseTo(comp.work.steps[0].result, 2);

    const b = SANDBOX_DEFAULTS["bond-price-yield"];
    const bond = nodeById("bond-prices-yields")!;
    expect(bond.work.sandbox).toBe("bond-price-yield");
    expect(bondPrice(b.face, b.couponRate, b.years, b.yld)).toBeCloseTo(bond.work.steps[0].result, 2);

    const d = SANDBOX_DEFAULTS["dcf-sensitivity"];
    const cw = nodeById("company-worth")!;
    expect(cw.work.sandbox).toBe("dcf-sensitivity");
    expect(dcfValue(d.fcf, d.r, d.g)!).toBeCloseTo(cw.work.steps[2].result, 1);
  });
});

describe("summary grammar", () => {
  it("uses 'an' before rates read aloud with a vowel sound", () => {
    expect(dcfSummary({ fcf: [100, 110, 120], r: 0.115, g: 0.03 })).toMatch(/^At an 11\.5% discount rate/);
    expect(dcfSummary({ fcf: [100, 110, 120], r: 0.08, g: 0.03 })).toMatch(/^At an 8\.0% discount rate/);
    expect(bondSummary({ face: 1000, couponRate: 0.08, years: 3, yld: 0.06 })).toMatch(/paying an 8\.0% coupon/);
    expect(bondSummary({ face: 1000, couponRate: 0.05, years: 3, yld: 0.06 })).toMatch(/paying a 5\.0% coupon/);
    expect(bondSummary({ face: 1000, couponRate: 0.05, years: 8, yld: 0.06 })).toMatch(/^An 8-year bond/);
    expect(bondSummary({ face: 1000, couponRate: 0.05, years: 11, yld: 0.06 })).toMatch(/^An 11-year bond/);
  });
});


describe("final review fixes", () => {
  it("labels the compounding axis without repeats or wrong roundings", () => {
    expect([0, 500, 1000, 1500, 2000].map(axisUsd)).toEqual(["$0", "$500", "$1k", "$1.5k", "$2k"]);
    expect(axisUsd(12_500)).toBe("$12.5k");
    expect(axisUsd(150_000)).toBe("$150k");
  });
  it("explains the dash cells in the DCF table", () => {
    const html = renderToStaticMarkup(createElement(DcfSandbox));
    expect(html).toContain("— means the discount rate is at or below growth, so the model has no answer.");
  });
});
