import { SourceInput } from './SourceInput';
/**
 Input for unassigning a market from companies.
 */
export interface MarketUnassignCompaniesInput {
  /** Ids of the companies to unassign the market from. A company that doesn't have the market is skipped.
A company always has at least one market, and its default market can only be unassigned once another market is its default.

Validation: not empty if sent, at most 2000 ids, each id at most once, each a positive whole number. Send companyIds, companySources or both. */
  companyIds?: number[];
  /** The companies to unassign the market from, by source. Each entry has the source's name and the company's id in that source. Can be combined with companyIds; a company listed twice counts once.

Validation: not empty if sent, at most 2000 entries. */
  companySources?: SourceInput[];
}
