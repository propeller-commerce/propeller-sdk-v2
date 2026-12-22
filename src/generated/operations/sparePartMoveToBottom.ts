/* Auto-generated. Do not edit. */
export const document: string = `fragment LocalizedStringFields on LocalizedString {
  language
  value
}

mutation sparePartMoveToBottom(\$id: ID!) {
  sparePartMoveToBottom(id: \$id) {
    id
    sku
    quantity
    sortOrder
    name {
      ...LocalizedStringFields
    }
  }
}`;
