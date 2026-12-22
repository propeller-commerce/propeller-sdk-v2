import { AdminUserPreferenceSortField } from '../enum/AdminUserPreferenceSortField';
import { SortOrder } from '../enum/SortOrder';
/**
 Input object for AdminUserPreferenceSortInput
 */
export interface AdminUserPreferenceSortInput {
  /** Field to sort preferences by. Must be one of: TYPE, KEY, CREATED_AT, LAST_MODIFIED_AT */
  field: AdminUserPreferenceSortField;
  /** Sort direction for the specified field. Must be either ASC (ascending) or DESC (descending) */
  order?: SortOrder;
}
