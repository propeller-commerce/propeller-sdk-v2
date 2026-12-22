import { Market } from './Market';
import { MarketCompanyActions } from './MarketCompanyActions';
/**
 The market of an assign or unassign, and what happened to each company.
 */
export interface MarketCompanyActionsResponse {
  /** The market. */
  market?: Market;
  /** What happened to each company. */
  actions: MarketCompanyActions;
}
