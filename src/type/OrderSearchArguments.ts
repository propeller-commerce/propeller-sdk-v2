import { FulfillmentState } from '../enum/FulfillmentState';
import { OrderType } from '../enum/OrderType';
import { OrderSearchFields } from '../enum/OrderSearchFields';
import { OrderExportStatus } from '../enum/OrderExportStatus';
import { DateSearchInput } from './DateSearchInput';
import { OrderSortInput } from './OrderSortInput';
import { DecimalSearchInput } from './DecimalSearchInput';
import { SourceInput } from './SourceInput';
/**
 Input object for OrderSearchArguments
 */
export interface OrderSearchArguments {
  /** Pagination page number */
  page: number;
  /** Pagination offset number */
  offset: number;
  /** Search by date created */
  createdAt?: DateSearchInput;
  /** Search by date changed */
  lastModifiedAt?: DateSearchInput;
  /** Inputs to sort by */
  sortInputs?: OrderSortInput[];
  /** Pass one order more userId's to retrieve order for */
  userId?: number[];
  /** Only search for orders in these statuses */
  status?: string[];
  /** Only search for orders of the types */
  type?: OrderType[];
  /** Search term */
  term?: string;
  /** List of fields to search in */
  termFields?: OrderSearchFields[];
  /** Search by price range */
  price?: DecimalSearchInput;
  /** Search by company ids */
  companyIds?: number[];
  /** List of company sources */
  companySources?: SourceInput[];
  /** Search by original order ids */
  originalOrderIds?: number[];
  /** Only search for orders with export status */
  exportStatuses?: OrderExportStatus[];
  /** Search by export date */
  exportedAt?: DateSearchInput;
  /** Search by valid until date */
  validUntil?: DateSearchInput;
  /** Only return orders in any of these fulfilment states (not, partially or fully shipped). Computed from product lines and shipments that have been dispatched: IN_TRANSIT, OUT_FOR_DELIVERY, DELIVERED, PARTIALLY_DELIVERED, FAILED_DELIVERY, EXCEPTION or no status */
  fulfillmentStates?: FulfillmentState[];
  /** Only return orders whose own `source` is one of these values (whole-value match, ignoring case), e.g. 'webshop' for orders placed through the webshop or 'api' for orders created through the API. Not to be confused with `sources`, which filters on the linked external records (such as EXACTGLOBE) instead */
  source?: string[];
  /** Only return orders whose payment method (`paymentData.method`) is one of these values (whole-value match, ignoring case), e.g. 'IDEAL' or 'invoice'. Orders without a payment method never match */
  paymentMethods?: string[];
  /** Search by order ids */
  ids?: number[];
}