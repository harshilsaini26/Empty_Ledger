import { describe, expect, it } from "vitest";
import { toPublic, toQuizItem } from "../lib/map/public";
import { formatValue, inputUnit } from "../lib/map/format";
import { NODES, nodeById } from "../content/map";

describe("toPublic", () => {
  it("never carries the hidden tags or functions", () => {
    for (const n of NODES) {
      const json = JSON.stringify(toPublic(n, (id) => nodeById(id)?.title));
      expect(json).not.toMatch(/"cfa"|FSA\.\d|QM\.\d|PM\.\d|EQ\.\d|evaluate/);
    }
  });
  it("formats the income statement's steps", () => {
    const p = toPublic(nodeById("income-statement")!, (id) => nodeById(id)?.title);
    expect(p.work.steps[0]).toMatchObject({ label: "Gross profit", result: "$400.00" });
    expect(p.work.steps[3].inputs).toContainEqual(["Tax rate", "25.0%"]);
    expect(p.sources).toHaveLength(2);
  });
});

describe("formatValue", () => {
  it("formats each unit", () => {
    expect(formatValue(2, "usd")).toBe("$2.00");
    expect(formatValue(1000, "usd")).toBe("$1,000.00");
    expect(formatValue(1_500_000, "usd")).toBe("$1.5M");
    expect(formatValue(0.073, "pct")).toBe("7.3%");
    expect(formatValue(1.5, "x")).toBe("1.50×");
    expect(formatValue(30, "years")).toBe("30 years");
  });
});

describe("input formatting", () => {
  const steps = (id: string) => toPublic(nodeById(id)!, (x) => nodeById(x)?.title).work.steps;
  it("shows counts as plain numbers inside a dollar step", () => {
    expect(steps("compounding")[0].inputs).toContainEqual(["Years", "30"]);
    expect(steps("income-statement")[4].inputs).toContainEqual(["Shares", "40"]);
  });
  it("shows dollar amounts inside a ratio step as plain numbers, not percentages", () => {
    expect(steps("profitability")[0].inputs).toContainEqual(["Revenue", "1,000"]);
  });
  it("shows rates, ratios and returns as percentages", () => {
    expect(steps("forecasting")[2].inputs).toContainEqual(["Retention ratio", "60.0%"]);
    expect(steps("index-funds")[0].inputs).toContainEqual(["Fee", "0.05%"]);
  });
});

describe("toQuizItem", () => {
  it("turns a Prove it question into a quiz item with whys", () => {
    const q = nodeById("income-statement")!.prove[0];
    const item = toQuizItem(q);
    expect(item.choices).toHaveLength(3);
    expect(item.whys).toEqual(q.options.map((o) => o.why));
    expect(item.explain).toBe(q.options[q.answer].why);
  });
});

describe("inputUnit", () => {
  it("shows new rate-like inputs as percentages and measures as plain", () => {
    for (const n of ["Yield", "Market yield", "Spread", "Inflation", "Probability", "Recovery", "Unemployed share"]) expect(inputUnit(n, "usd"), n).toBe("pct");
    for (const n of ["Duration", "Beta", "Unemployed", "Labour force"]) expect(inputUnit(n, "pct"), n).toBe("plain");
    expect(formatValue(-0.07, "pct")).toBe("-7.0%");
    expect(formatValue(-27.25, "usd")).toBe("-$27.25");
  });
});

describe("sandbox passthrough", () => {
  const pub = (id: string) => toPublic(nodeById(id)!, (x) => nodeById(x)?.title);
  it("passes a star's sandbox to the browser", () => {
    expect(pub("compounding").work.sandbox).toBe("compounding");
  });
  it("leaves the key off for a star with no sandbox", () => {
    expect("sandbox" in pub("income-statement").work).toBe(false);
  });
});

describe("multiples display", () => {
  it("shows peer multiples as plain numbers, not dollars", () => {
    expect(inputUnit("Peer P/E", "usd")).toBe("plain");
    expect(inputUnit("Peer EV/EBITDA", "usd")).toBe("plain");
  });
});
