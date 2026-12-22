import { WarehouseTermField } from '../enum/WarehouseTermField';
/**
 Input object for WarehousesSearchInput
 */
export interface WarehousesSearchInput {
  /** Search warehouses by ids */
  ids?: number[];
  /** Warehouse isActive status */
  isActive?: boolean;
  /** Warehouse isStore status */
  isStore?: boolean;
  /** Warehouse isPickupLocation status */
  isPickupLocation?: boolean;
  /** page input field */
  page?: number;
  /** offset input field */
  offset?: number;
  /** Free-text search term to filter by.

Performs a case-insensitive partial-match search across warehouse fields. The term is split into words and every word must match, in any of the searched fields, so `hub amster` finds `Amsterdam Hub`. Words shorter than 3 characters or longer than 255 are ignored and at most 5 words are used; a term with no searchable word is rejected. A blank term does not filter. */
  term?: string;
  /** Fields to search in when using the term filter.

Specifies which fields should be included in the full-text search when a term is provided. Defaults to searching in all fields. Array must contain unique values and be non-empty when provided. */
  termFields?: WarehouseTermField[];
}