import { AttributeAttributeDescriptionSearchInput } from './AttributeAttributeDescriptionSearchInput';
/**
 Input object for AttributeResultSearchInput
 */
export interface AttributeResultSearchInput {
  /** List of productIds to search attributes for */
  productIds?: number[];
  /** LIst of categoryIds to search attributes for */
  categoryIds?: number[];
  /** List of companyIds to search attributes for */
  companyIds?: number[];
  /** List of contactIds to search attributes for */
  contactIds?: number[];
  /** List of customerIds to search attributes for */
  customerIds?: number[];
  /** List of clusterIds to search attributes for */
  clusterIds?: number[];
  /** Pagination offset number */
  offset?: number;
  /** Pagination page number */
  page?: number;
  /** AttributeDescription fields to search attributes for */
  attributeDescription?: AttributeAttributeDescriptionSearchInput;
  /** Include default values */
  includeDefaultValues?: boolean;
  /** Order identifiers to search attributes for.

Specify a list of order IDs to retrieve attributes associated with those orders. Array must contain unique values. Only one resource type can be specified per search request. */
  orderIds?: number[];
  /** Order item identifiers to search attributes for.

Specify a list of order item IDs to retrieve attributes associated with those order items. Array must contain unique values. Only one resource type can be specified per search request. */
  orderItemIds?: number[];
}