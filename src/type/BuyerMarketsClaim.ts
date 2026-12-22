/**
 The markets of a customer, as put in the user's claims.

  Present only when the customer has at least one market.
 */
export interface BuyerMarketsClaim {
  /** Identifiers of the markets the customer is assigned to, in the order they were assigned.

    Never empty. An empty list never means the tenant default market. */
  marketIds: string[];
  /** Identifier of the market the customer uses when none is chosen.

    Empty when the customer has no default market. It is one of marketIds. */
  defaultMarketId?: string;
}
