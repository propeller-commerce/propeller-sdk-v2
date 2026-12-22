import { TenantMailConfigInput } from './TenantMailConfigInput';
import { ALLOW_QUOTE_INVALIDATION } from '../enum/ALLOW_QUOTE_INVALIDATION';
import { RESTRICT_SALES_PRICING_VISIBILITY } from '../enum/RESTRICT_SALES_PRICING_VISIBILITY';
import { LocalizedStringInput } from './LocalizedStringInput';
/**
 Input object for TenantUpdateInput
 Input for updating an existing tenant. All fields are optional.
 */
export interface TenantUpdateInput {
  /** Display name for the tenant */
  name?: string;
  /** Localized descriptions for the tenant in different languages */
  descriptions?: LocalizedStringInput[];
  /** Controls whether sales pricing information is restricted within this tenant */
  restrictSalesPricingVisibility?: RESTRICT_SALES_PRICING_VISIBILITY;
  /** Controls whether quotes can be invalidated within this tenant */
  allowQuoteInvalidation?: ALLOW_QUOTE_INVALIDATION;
  /** Default number of days before quotes expire within this tenant */
  quoteDefaultExpiryPeriodDays?: number;

  /** [SETTING] Default application UI language for this tenant as a 2-character code (e.g. EN, NL).
Used when no user-specific language preference is available. */
  defaultAppLanguage?: string;
  /** [SETTING] Default data language for this tenant as a 2-character code (e.g. EN, NL).
Applied to localized data fields when no explicit language is requested. */
  defaultDataLanguage?: string;
  /** [SETTING] Whether back-office users with access to this tenant must sign in with two-factor authentication. A tenant created without it gets false.
Only admin and internal callers may change this setting. */
  forceMfa?: boolean;
  /** [SETTING] Web address (https) of the page that handles this tenant's password links (setting or resetting a password). When empty, the links open the identity provider's standard page.
Only admin and internal callers may change this setting. Send null to go back to the standard page. */
  passwordActionUrl?: string;
  /** [SETTING] Number of decimals used to show and round prices within this tenant (2 to 5).
Prices are stored with up to 5 decimals; this controls how many are displayed and used for rounding. Omit it to keep the current value; null is refused. */
  priceDecimals?: number;
  /** [SETTING] Whether the back office lets users who may edit a record add, change and remove its sources (another system's name and the record's id there).
Only the back office reads this setting: the API accepts source changes either way. Omit it to keep the current value; null is refused. */
  allowSourceEditing?: boolean;
  /** [SETTING] Whether the Sales Hub works with customers as well as with companies and their contacts.
Only the back office reads this setting: the API serves customers either way. Omit it to keep the current value; null is refused. */
  allowSalesHubCustomers?: boolean;
  /** Mail provider credentials to rotate into the tenant's configuration. Update only, values are not returned from the api. Omit to leave them unchanged. */
  mailConfig?: TenantMailConfigInput;
}
