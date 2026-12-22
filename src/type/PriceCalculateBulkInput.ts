import { PriceCalculateBulkLineInput } from './PriceCalculateBulkLineInput';
/**
 Price many order lines in one request, under a single customer context.

  One order belongs to one customer, so the identity and tax zone are shared and only quantity varies
  per line. Lines are deduplicated by (productId, quantity) before calculation.
 */
export interface PriceCalculateBulkInput {
  /** The lines to price. At least one. */
  lines: PriceCalculateBulkLineInput[];
  /** Two-character tax zone applied to every line. */
  taxZone?: string;
  /** Contact the prices are calculated for. */
  contactId?: number;
  /** Customer the prices are calculated for. */
  customerId?: number;
  /** Company the prices are calculated for. */
  companyId?: number;
}
