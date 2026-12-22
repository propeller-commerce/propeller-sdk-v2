import { AdminUserPreferenceScope } from '../enum/AdminUserPreferenceScope';
import { AdminUserPreferenceSortInput } from './AdminUserPreferenceSortInput';
import { DateSearchInput } from './DateSearchInput';
/**
 Search and pagination parameters for retrieving admin user preferences. Supports filtering by id, owner, type, key and scope, date filters, pagination controls and custom sorting.
 */
export interface AdminUserPreferenceSearchInput {
  /** Pagination page number */
  page?: number;
  /** Pagination offset number */
  offset?: number;
  /** Search by date created */
  createdAt?: DateSearchInput;
  /** Search by date changed */
  lastModifiedAt?: DateSearchInput;
  /** Inputs to sort by */
  sortInputs?: AdminUserPreferenceSortInput[];
  /** Filter by preference identifiers. */
  ids?: string[];
  /** Filter by the administrative users the preferences belong to. Defaults to the authenticated admin user. Naming another admin user requires a role. */
  adminUserIds?: number[];
  /** Filter by preference types, for example ['dataTable']. */
  types?: string[];
  /** Filter by preference keys. */
  keys?: string[];
  /** Filter by scope. When omitted, both the global preferences and the preferences of the tenant of the request are returned. */
  scopes?: AdminUserPreferenceScope[];
}
