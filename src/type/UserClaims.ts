import { BuyerMarketsClaim } from './BuyerMarketsClaim';
import { CompanyMarketsClaim } from './CompanyMarketsClaim';
/**
 Object class for UserClaims
 */
export interface UserClaims {
  /** userId field */
  userId: number;
  /** userDirectoryId field */
  userDirectoryId: number;
  /** adminUserId field */
  adminUserId: number;
  /** contactId field */
  contactId?: number;
  /** customerId field */
  customerId?: number;
  /** companyId field */
  companyId?: number;
  /** companyIds field */
  companyIds?: number[];
  /** roles field */
  roles: string[];
  /** discounts field */
  discounts: string[];
  /** acllist field */
  acllist: number[];
  /** class field */
  class: string;
  /** loginRoot field */
  loginRoot?: number;
  /** dateCreated field */
  dateCreated: string;
  /** The markets of each company the user belongs to, for a contact.

    Missing means unknown: look the markets up. A company in companyIds without an entry here has unknown markets too: look those up. An entry always has at least one market, and an empty list never means the tenant default market. Customers and admins have no companyMarkets. */
  companyMarkets?: CompanyMarketsClaim[];
  /** The markets of the user, for a customer.

    Missing means unknown: look the markets up. When present it always has at least one market, and an empty list never means the tenant default market. Contacts and admins have no customerMarkets. */
  customerMarkets?: BuyerMarketsClaim;
}