/* Auto-generated. Do not edit. */
export const document: string = `fragment CategoryBulkDeleteResponseFields on CategoryBulkDeleteResponse {
  deletedIds
  failedIds
  failures {
    ...CategoryDeleteFailureFields
  }
}

fragment CategoryDeleteFailureFields on CategoryDeleteFailure {
  key
  categoryId
  reason
}

mutation categoryDeleteBulk(\$categoryIds: [Int!]!) {
  categoryDeleteBulk(categoryIds: \$categoryIds) {
    ...CategoryBulkDeleteResponseFields
  }
}`;
