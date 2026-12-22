/* Auto-generated. Do not edit. */
export const document: string = `fragment OrderEventActionOptionFields on OrderEventActionOption {
  id
  action
  names {
    ...LocalizedStringFields
  }
  isDefault
}

fragment LocalizedStringFields on LocalizedString {
  language
  value
}

query orderEventActions(\$input: OrderEventActionSearchInput!) {
  orderEventActions(input: \$input) {
    ...OrderEventActionOptionFields
  }
}`;
