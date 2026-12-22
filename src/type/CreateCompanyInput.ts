/**
 Input object for CreateCompanyInput
 */
export interface CreateCompanyInput {
  /** name input field */
  name?: string;
  /** taxNumber input field */
  taxNumber?: string;
  /** cocNumber input field */
  cocNumber?: string;
  /** debtorId input field */
  debtorId?: string;
  /** email input field */
  email?: string;
  /** phone input field */
  phone?: string;
  /** notes input field */
  notes?: string;
  /** Ids of the markets the new company buys in. Can't be empty or null. One market becomes its default; with more, send defaultMarketId too. Without either field: the tenant's default market. Without a token, each market must be on the request's channel. */
  marketIds?: string[];
  /** Id of the new company's default market; must be in marketIds. Sent alone, it is the company's only market. Can't be null. */
  defaultMarketId?: string;
}