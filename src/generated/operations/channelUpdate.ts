/* Auto-generated. Do not edit. */
export const document: string = `fragment ChannelFields on Channel {
  id
  name
  descriptions {
    ...LocalizedStringFields
  }
  catalogRootId
  anonymousUserId
  createdAt
  lastModifiedAt
  tenant {
    id
    name
    descriptions {
      ...LocalizedStringFields
    }
    createdAt
    lastModifiedAt
    restrictSalesPricingVisibility
    allowQuoteInvalidation
    quoteDefaultExpiryPeriodDays
  }
  defaultMarket {
    ...MarketMinimalFields
  }
  markets {
    ...MarketMinimalFields
  }
}

fragment LocalizedStringFields on LocalizedString {
  language
  value
}

fragment MarketMinimalFields on Market {
  id
  code
  names {
    ...LocalizedStringFields
  }
  currency
  isDefault
  defaultTaxZone
  cashRounding
}

mutation channelUpdate(\$id: Int!, \$input: ChannelUpdateInput!) {
  channelUpdate(id: \$id, input: \$input) {
    ...ChannelFields
  }
}`;
