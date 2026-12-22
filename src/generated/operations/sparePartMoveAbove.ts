/* Auto-generated. Do not edit. */
export const document: string = `fragment LocalizedStringFields on LocalizedString {
  language
  value
}

mutation sparePartMoveAbove(\$id: ID!, \$targetId: ID!) {
  sparePartMoveAbove(id: \$id, targetId: \$targetId) {
    id
    sku
    quantity
    sortOrder
    name {
      ...LocalizedStringFields
    }
  }
}`;
