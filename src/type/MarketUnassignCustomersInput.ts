import { SourceInput } from './SourceInput';
/**
 Input for unassigning a market from customers.
 */
export interface MarketUnassignCustomersInput {
  /** Ids of the customers to unassign the market from. A customer that doesn't have the market is skipped.
A customer always has at least one market, and its default market can only be unassigned once another market is its default.

Validation: not empty if sent, at most 2000 ids, each id at most once, each a positive whole number. Send customerIds, customerSources or both. */
  customerIds?: number[];
  /** The customers to unassign the market from, by source. Each entry has the source's name and the customer's id in that source. Can be combined with customerIds; a customer listed twice counts once.

Validation: not empty if sent, at most 2000 entries. */
  customerSources?: SourceInput[];
}
