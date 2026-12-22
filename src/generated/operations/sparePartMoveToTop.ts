/* Auto-generated. Do not edit. */
export const document: string = `fragment LocalizedStringFields on LocalizedString {
  language
  value
}

mutation sparePartMoveToTop(\$id: ID!) {
  sparePartMoveToTop(id: \$id) {
    id
    sku
    quantity
    sortOrder
    name {
      ...LocalizedStringFields
    }
  }
}`;
