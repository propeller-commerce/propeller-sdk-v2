/* Auto-generated. Do not edit. */
export const document: string = `fragment ProductBulkDeleteResponseFields on ProductBulkDeleteResponse {
  deletedIds
  failedIds
  failures {
    ...ProductDeleteFailureFields
  }
}

fragment ProductDeleteFailureFields on ProductDeleteFailure {
  key
  productId
  reason
}

mutation productDeleteBulk(\$productIds: [Int!]!) {
  productDeleteBulk(productIds: \$productIds) {
    ...ProductBulkDeleteResponseFields
  }
}`;
