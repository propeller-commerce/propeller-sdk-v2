/**
 * @enum CustomerFieldName
 Fields available for Customer mapping
 */
export enum CustomerFieldName {
  DEBTOR_ID = "DEBTOR_ID",
  FIRST_NAME = "FIRST_NAME",
  MIDDLE_NAME = "MIDDLE_NAME",
  LAST_NAME = "LAST_NAME",
  ABBREVIATION = "ABBREVIATION",
  TITLE = "TITLE",
  DATE_OF_BIRTH = "DATE_OF_BIRTH",
  GENDER = "GENDER",
  SSN = "SSN",
  PHONE = "PHONE",
  EMAIL = "EMAIL",
  PRIMARY_LANGUAGE = "PRIMARY_LANGUAGE",
  CUSTOMER_ID = "CUSTOMER_ID",
SOURCE_NAME = "SOURCE_NAME",
  SOURCE_ID = "SOURCE_ID",
/**
   * @deprecated Use `PRIMARY_LANGUAGE` instead of `LANGUAGE`. The importer ignores this column.
   */
  LANGUAGE = "LANGUAGE",
  /** [Optional][String] Code of the market a new customer gets (case-sensitive, e.g. CH-CHF). Empty: the tenant's default market. Ignored for an existing customer. An unknown code fails only this row. */
  MARKET = "MARKET",
}