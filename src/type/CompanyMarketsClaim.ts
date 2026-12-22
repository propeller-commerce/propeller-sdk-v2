/**
 The markets of one company, as put in the user's claims.

  An entry always has at least one market. A company without an entry has unknown markets: look them up.
 */
export interface CompanyMarketsClaim {
  /** Identifier of the company these markets belong to.

    Matches one of the identifiers in the claims' companyIds. */
  companyId: number;
  /** Identifiers of the markets the company is assigned to, in the order they were assigned.

    Never empty. An empty list never means the tenant default market. */
  marketIds: string[];
  /** Identifier of the market the company uses when none is chosen.

    Empty when the company has no default market. It is one of marketIds. */
  defaultMarketId?: string;
}
