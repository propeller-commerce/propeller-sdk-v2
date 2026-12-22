/* Auto-generated. Do not edit. */
export const document: string = `fragment TenantFields on Tenant {
  id
  name
  descriptions {
    language
    value
  }
  createdAt
  lastModifiedAt
  restrictSalesPricingVisibility
  allowQuoteInvalidation
  quoteDefaultExpiryPeriodDays
  defaultAppLanguage
  defaultDataLanguage
  priceDecimals
  forceMfa
  passwordActionUrl
  allowSourceEditing
  allowSalesHubCustomers
}

query tenant {
  tenant {
    ...TenantFields
  }
}`;
