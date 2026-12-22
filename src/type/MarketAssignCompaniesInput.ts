import { SourceInput } from './SourceInput';
/**
 Input for assigning a market to companies. One call assigns the same market, with the same isDefault, to every company in the list.
 */
export interface MarketAssignCompaniesInput {
  /** Ids of the companies to assign the market to. Assigning a market a company already has changes nothing.

Validation: not empty if sent, at most 2000 ids, each id at most once, each a positive whole number. Send companyIds, companySources or both. */
  companyIds?: number[];
  /** The companies to assign the market to, by source. Each entry has the source's name and the company's id in that source. Can be combined with companyIds; a company listed twice counts once.

Validation: not empty if sent, at most 2000 entries. */
  companySources?: SourceInput[];
  /** Set to true to make this market the default market of every company in the list. Their previous default stops being the default.
Not sent: a company's default stays as it is, and a company's first market becomes its default.
false is refused: a company with markets always has a default market. */
  isDefault?: boolean;
}
