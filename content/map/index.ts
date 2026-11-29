// Server-side content index. Client components must not import this file:
// use ./catalog instead, which carries no hidden tags or functions.
import type { CatalogEntry, MapNode, RegionId } from "@/lib/map/types";
import { REGION_IDS } from "@/lib/map/types";

import incomeStatement from "./financial-statements/income-statement";
import balanceSheet from "./financial-statements/balance-sheet";
import cashFlow from "./financial-statements/cash-flow";
import profitability from "./financial-statements/profitability";
import liquiditySolvency from "./financial-statements/liquidity-solvency";
import efficiency from "./financial-statements/efficiency";
import returnsDupont from "./financial-statements/returns-dupont";
import earningsQuality from "./financial-statements/earnings-quality";
import distressScores from "./financial-statements/distress-scores";
import banks from "./financial-statements/banks";
import forecasting from "./financial-statements/forecasting";
import cashVsAccrual from "./financial-statements/cash-vs-accrual";
import capitalizeOrExpense from "./financial-statements/capitalize-or-expense";
import compounding from "./time-value/compounding";
import diversification from "./investing/diversification";
import indexFunds from "./investing/index-funds";
import retirementSpending from "./investing/retirement-spending";
import companyWorth from "./stocks/company-worth";
import budgetVsActual from "./financial-manager/budget-vs-actual";
import whatIsABond from "./bonds/what-is-a-bond";
import bondPricesYields from "./bonds/bond-prices-yields";
import duration from "./bonds/duration";
import creditRisk from "./bonds/credit-risk";
import describingReturns from "./statistics/describing-returns";
import estimatingBeta from "./statistics/estimating-beta";
import marketStructures from "./economics/market-structures";
import businessCycle from "./economics/business-cycle";
import centralBanksRates from "./economics/central-banks-rates";
import forwardsFutures from "./managing-risk/forwards-futures";
import callsAndPuts from "./managing-risk/calls-and-puts";
import hedgingOrSpeculating from "./managing-risk/hedging-or-speculating";
import privateEquity from "./alternatives/private-equity";
import realEstateReits from "./alternatives/real-estate-reits";
import hedgeFundFees from "./alternatives/hedge-fund-fees";
import whyTrustMatters from "./ethics/why-trust-matters";
import clientsFirst from "./ethics/clients-first";
import conflictsOfInterest from "./ethics/conflicts-of-interest";
import yieldCurve from "./bonds/yield-curve";
import governmentBonds from "./bonds/government-bonds";
import pooledLoans from "./bonds/pooled-loans";
import fairMarkets from "./ethics/fair-markets";
import putCallParity from "./managing-risk/put-call-parity";
import npvIrr from "./financial-manager/npv-irr";
import debtAndEquity from "./financial-manager/debt-and-equity";
import valuingMultiples from "./stocks/valuing-multiples";
import requiredReturn from "./stocks/required-return";

const ALL: MapNode[] = [
  incomeStatement,
  balanceSheet,
  cashFlow,
  profitability,
  liquiditySolvency,
  efficiency,
  returnsDupont,
  earningsQuality,
  distressScores,
  banks,
  forecasting,
  cashVsAccrual,
  capitalizeOrExpense,
  compounding,
  diversification,
  indexFunds,
  retirementSpending,
  companyWorth,
  budgetVsActual,
  whatIsABond,
  bondPricesYields,
  duration,
  creditRisk,
  describingReturns,
  estimatingBeta,
  marketStructures,
  businessCycle,
  centralBanksRates,
  forwardsFutures,
  callsAndPuts,
  hedgingOrSpeculating,
  privateEquity,
  realEstateReits,
  hedgeFundFees,
  whyTrustMatters,
  clientsFirst,
  conflictsOfInterest,
  yieldCurve,
  governmentBonds,
  pooledLoans,
  fairMarkets,
  putCallParity,
  npvIrr,
  debtAndEquity,
  valuingMultiples,
  requiredReturn,
];

export const NODES: MapNode[] = REGION_IDS.flatMap((r) => ALL.filter((n) => n.region === r));

const BY_ID = new Map(NODES.map((n) => [n.id, n]));

export const nodeById = (id: string): MapNode | undefined => BY_ID.get(id);

export const nodesIn = (region: RegionId): MapNode[] => NODES.filter((n) => n.region === region);

export function toCatalogEntry(n: MapNode): CatalogEntry {
  const e: CatalogEntry = { id: n.id, region: n.region, title: n.title, competency: n.competency, easierAfter: n.easierAfter };
  if (n.badge) e.badge = n.badge;
  return e;
}
