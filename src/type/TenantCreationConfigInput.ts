import { ALLOW_QUOTE_INVALIDATION } from '../enum/ALLOW_QUOTE_INVALIDATION';
import { RESTRICT_SALES_PRICING_VISIBILITY } from '../enum/RESTRICT_SALES_PRICING_VISIBILITY';
/**
 Tenant-level configuration applied to the freshly created tenant.
 */
export interface TenantCreationConfigInput {
  /** Free-text description for the tenant (stored as a localized description). */
  description?: string;
  /** [SETTING] Whether sales pricing information is restricted within this tenant. */
  restrictSalesPricingVisibility?: RESTRICT_SALES_PRICING_VISIBILITY;
  /** [SETTING] Whether quotes can be invalidated within this tenant. */
  allowQuoteInvalidation?: ALLOW_QUOTE_INVALIDATION;
  /** [SETTING] Default number of days before quotes expire within this tenant. */
  quoteDefaultExpiryPeriodDays?: number;
  /** [SETTING] Default application UI language as a 2-character code (e.g. EN, NL).
Stored uppercased regardless of the casing supplied. */
  defaultAppLanguage?: string;
  /** [SETTING] Default data language as a 2-character code (e.g. EN, NL).
Stored uppercased regardless of the casing supplied. */
  defaultDataLanguage?: string;
}
