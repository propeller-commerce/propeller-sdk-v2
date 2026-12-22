import { ALLOW_QUOTE_INVALIDATION } from '../enum/ALLOW_QUOTE_INVALIDATION';
import { RESTRICT_SALES_PRICING_VISIBILITY } from '../enum/RESTRICT_SALES_PRICING_VISIBILITY';
import { LocalizedString } from './LocalizedString';
import { Channel } from './Channel';
/**
 Object class for Tenant
 Represents a tenant - the top-level organizational unit in the system.
 Tenants contain channels and have their own configuration settings.
 */
export interface Tenant {
  /** Unique identifier for the tenant */
  id: string;
  /** Display name of the tenant */
  name: string;
  /** Localized descriptions of the tenant in different languages */
  descriptions?: LocalizedString[];
  /** Timestamp when the tenant was created */
  createdAt: string;
  /** Timestamp when the tenant was last modified */
  lastModifiedAt: string;
  /** Controls whether sales pricing information is restricted within this tenant */
  restrictSalesPricingVisibility: RESTRICT_SALES_PRICING_VISIBILITY;
  /** Controls whether quotes can be manually invalidated within this tenant */
  allowQuoteInvalidation: ALLOW_QUOTE_INVALIDATION;
  /** Default number of days before quotes expire within this tenant */
  quoteDefaultExpiryPeriodDays?: number;
  /** All channels belonging to this tenant */
  channels: Channel[];

  /** [SETTING] Default application UI language for this tenant as a 2-character code (e.g. EN, NL).
Used when no user-specific language preference is available. */
  defaultAppLanguage: string;
  /** [SETTING] Default data language for this tenant as a 2-character code (e.g. EN, NL).
Applied to localized data fields when no explicit language is requested. */
  defaultDataLanguage?: string;
  /** [SETTING] Number of decimals used to show and round prices within this tenant (2 to 5).
Prices are stored with up to 5 decimals; this controls how many are displayed and used for rounding. */
  priceDecimals: number;
  /** [SETTING] Whether back-office users with access to this tenant must sign in with two-factor authentication.
Applies per user: a user who can access any tenant with this setting enabled needs two-factor authentication in every tenant. */
  forceMfa: boolean;
  /** [SETTING] Web address of the page that handles this tenant's password links (setting or resetting a password).
When empty, the links open the identity provider's standard page. */
  passwordActionUrl?: string;
  /** [SETTING] Whether the back office lets users who may edit a record add, change and remove its sources (another system's name and the record's id there). False by default: the back office shows sources read-only.
Only the back office reads this setting: the API accepts source changes either way. */
  allowSourceEditing: boolean;
  /** [SETTING] Whether the Sales Hub works with customers as well as with companies and their contacts. False by default: the Sales Hub shows companies and contacts only.
Only the back office reads this setting: the API serves customers either way. */
  allowSalesHubCustomers: boolean;
}
