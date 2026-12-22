import { Sort } from '../enum/Sort';
import { MediaLocalizedStringInput } from './MediaLocalizedStringInput';
/**
 Input object for MediaDocumentSearchInput
 */
export interface MediaDocumentSearchInput {
  /** Search by unique product identifier */
  productId?: number;
  /** Search by unique category identifier */
  categoryId?: number;
  /** Search by unique cluster identifier */
  clusterId?: number;
  /** Search by unique spareparts machine identifier */
  sparePartsMachineId?: string;
  /** Search by media item short description. */
  description?: MediaLocalizedStringInput;
  /** Search by media item tags. */
  tag?: MediaLocalizedStringInput;
  /** Media item search sort [Default=ASC] */
  sort?: Sort;
  /** Pagination - page number [default=1] */
  page?: number;
  /** Pagination - offset number [default=12] */
  offset?: number;
  /** Find records by key: the source system, given together with sourceIds. */
  source?: string;
  /** Ids in that source system, given together with source. A record matches when it holds any of these keys; letter case is ignored. At most 1000 ids. */
  sourceIds?: string[];
}