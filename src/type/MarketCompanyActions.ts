import { MarketCompanyAction } from './MarketCompanyAction';
/**
 The result for each company named in an assign or unassign.
 */
export interface MarketCompanyActions {
  /** One result per company, in the order they were sent. */
  data: MarketCompanyAction[];
  /** Messages about the call as a whole. */
  messages: string[];
}
