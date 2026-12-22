/* Auto-generated. Do not edit. */
export const document: string = `fragment MarketCustomerActionsResponseFields on MarketCustomerActionsResponse {
  market {
    ...MarketFields
  }
  actions {
    ...MarketCustomerActionsFields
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

fragment MarketCustomerActionsFields on MarketCustomerActions {
  data {
    ...MarketCustomerActionFields
  }
  messages
}

fragment MarketCustomerActionFields on MarketCustomerAction {
  key
  lookupKey
  customerId
  success
  message
}

mutation marketUnassignCustomers(\$id: String!, \$input: MarketUnassignCustomersInput!) {
  marketUnassignCustomers(id: \$id, input: \$input) {
    ...MarketCustomerActionsResponseFields
  }
}`;
