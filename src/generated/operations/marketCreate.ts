/* Auto-generated. Do not edit. */
export const document: string = `fragment MarketFields on Market {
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

mutation marketCreate(\$input: MarketCreateInput!) {
  marketCreate(input: \$input) {
    ...MarketFields
  }
}`;
