import { Gender } from '../enum/Gender';
import { YesNo } from '../enum/YesNo';
/**
 Input for registering a new customer.
 */
export interface RegisterCustomerInput {
  /** firstName input field */
  firstName?: string;
  /** middleName input field */
  middleName?: string;
  /** lastName input field */
  lastName?: string;
  /** gender input field */
  gender?: Gender;
  /** email input field */
  email?: string;
  /** phone input field */
  phone?: string;
  /** mobile input field */
  mobile?: string;
  /** dateOfBirth input field */
  dateOfBirth?: string;
  /** mailingList input field */
  mailingList?: YesNo;
  /** The primary language of the customer. */
  primaryLanguage?: string;
  /** Optionally create a prefilled password. When omitted the customer can set a new password using password reset(link) */
  password?: string;
  /** Ids of the markets the new customer buys in. Can't be empty or null. One market becomes its default; with more, send defaultMarketId too. Without either field: the tenant's default market. Without a token (self-registration), each market must be on the request's channel. */
  marketIds?: string[];
  /** Id of the new customer's default market; must be in marketIds. Sent alone, it is the customer's only market. Can't be null. */
  defaultMarketId?: string;
}