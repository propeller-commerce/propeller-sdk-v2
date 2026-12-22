/* Auto-generated. Do not edit. */
export const document: string = `fragment LocalizedStringFields on LocalizedString {
  language
  value
}

mutation sparePartMoveBelow(\$id: ID!, \$targetId: ID!) {
  sparePartMoveBelow(id: \$id, targetId: \$targetId) {
    id
    sku
    quantity
    sortOrder
    name {
      ...LocalizedStringFields
    }
  }
}`;
