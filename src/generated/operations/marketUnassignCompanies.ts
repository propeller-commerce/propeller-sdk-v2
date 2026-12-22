/* Auto-generated. Do not edit. */
export const document: string = `fragment MarketCompanyActionsResponseFields on MarketCompanyActionsResponse {
  market {
    ...MarketFields
  }
  actions {
    ...MarketCompanyActionsFields
  }
}

fragment MarketFields on Market {
  id
  code
  names {
    ...LocalizedStringFields
  }
  descriptions {
    ...LocalizedStringFields
  }
  currency
  isDefault
  defaultTaxZone
  cashRounding
  createdAt
  lastModifiedAt
  channels {
    id
    name
  }
}

fragment LocalizedStringFields on LocalizedString {
  language
  value
}

fragment MarketCompanyActionsFields on MarketCompanyActions {
  data {
    ...MarketCompanyActionFields
  }
  messages
}

fragment MarketCompanyActionFields on MarketCompanyAction {
  key
  lookupKey
  companyId
  success
  message
}

mutation marketUnassignCompanies(\$id: String!, \$input: MarketUnassignCompaniesInput!) {
  marketUnassignCompanies(id: \$id, input: \$input) {
    ...MarketCompanyActionsResponseFields
  }
}`;
