import { CartSharedAccess } from '../enum/CartSharedAccess';
import { CartStatus } from '../enum/CartStatus';
import { DateSearchInput } from './DateSearchInput';
import { CartSortInput } from './CartSortInput';
/**
 Input object for CartSearchInput
 */
export interface CartSearchInput {
  /** Cart unique identifiers */
  ids?: string[];
  /** Contact unique identifiers */
  contactIds?: number[];
  /** Customer unique identifiers */
  customerIds?: number[];
  /** Company unique identifiers */
  companyIds?: number[];
  /** Cart status */
  statuses?: CartStatus[];
  /** Page number */
  page?: number;
  /** Offset number */
  offset?: number;
  /** Search by date created */
  createdAt?: DateSearchInput;
  /** Search by date changed */
  lastModifiedAt?: DateSearchInput;
  /** Inputs to sort by */
  sortInputs?: CartSortInput[];
  /** Filter by shared access level.

    Returns carts matching any of the specified shared access levels. For non-elevated callers this defaults to [NO] (only your own, non-shared carts); pass e.g. [VIEWABLE] to also surface same-company carts shared at that level. */
  shared?: CartSharedAccess[];
}