/**
 * @enum OrderSortField
 Fields available for sorting Order records
 */
export enum OrderSortField {
  ID = "ID",
  LAST_MODIFIED_AT = "LAST_MODIFIED_AT",
  CREATED_AT = "CREATED_AT",
  STATUS = "STATUS",
  COMPANY = "COMPANY",
  TOTAL_GROSS = "TOTAL_GROSS",
  /** Sort by the linked company's name alphabetically (follows renames) */
  COMPANY_NAME = "COMPANY_NAME",
}