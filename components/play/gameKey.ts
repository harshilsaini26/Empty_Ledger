import type { CompanyRecord } from "@/lib/engine/types";

/** Progress key for one company game, e.g. "co:AAPL:statements". */
export const gameKey = (rec: CompanyRecord, tab: string) => `co:${rec.uploaded ? "upload" : rec.ticker}:${tab}`;
