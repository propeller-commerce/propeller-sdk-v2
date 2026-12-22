import { SourceInput } from './SourceInput';
/**
 Input for assigning a market to customers. One call assigns the same market, with the same isDefault, to every customer in the list.
 */
export interface MarketAssignCustomersInput {
  /** Ids of the customers to assign the market to. Assigning a market a customer already has changes nothing.

Validation: not empty if sent, at most 2000 ids, each id at most once, each a positive whole number. Send customerIds, customerSources or both. */
  customerIds?: number[];
  /** The customers to assign the market to, by source. Each entry has the source's name and the customer's id in that source. Can be combined with customerIds; a customer listed twice counts once.

Validation: not empty if sent, at most 2000 entries. */
  customerSources?: SourceInput[];
  /** Set to true to make this market the default market of every customer in the list. Their previous default stops being the default.
Not sent: a customer's default stays as it is, and a customer's first market becomes its default.
false is refused: a customer with markets always has a default market. */
  isDefault?: boolean;
}
