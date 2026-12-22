/**
 What happened to one company named in an assign or unassign.
 */
export interface MarketCompanyAction {
  /** The company as it was named: its id, or its source as name:id. */
  key: string;
  /** How the company was named: "id" or "sourceId". */
  lookupKey: string;
  /** Id of the company. Empty when it wasn't found. */
  companyId?: number;
  /** Whether the company ends up as the call asked. */
  success: boolean;
  /** What happened, or why it didn't. */
  message: string;
}
