/**
 * @enum CompanyFieldName
 Fields available for Company mapping
 */
export enum CompanyFieldName {
  COMPANY_ID = "COMPANY_ID",
  NAME = "NAME",
  LANGUAGE = "LANGUAGE",
TAX_NUMBER = "TAX_NUMBER",
  COC_NUMBER = "COC_NUMBER",
  DEBTOR_ID = "DEBTOR_ID",
  DEPARTMENT = "DEPARTMENT",
  OFFICE = "OFFICE",
  NOTES = "NOTES",
  SOURCE_NAME = "SOURCE_NAME",
  SOURCE_ID = "SOURCE_ID",
  /** [Optional][String] Code of the market a new company gets (case-sensitive, e.g. CH-CHF). Empty: the tenant's default market. Ignored for an existing company. An unknown code fails only this row. */
  MARKET = "MARKET",
}