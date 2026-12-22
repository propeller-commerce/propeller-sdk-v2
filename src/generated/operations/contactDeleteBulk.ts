/* Auto-generated. Do not edit. */
export const document: string = `fragment ContactBulkDeleteResponseFields on ContactBulkDeleteResponse {
  deletedIds
  failedIds
  failures {
    ...ContactDeleteFailureFields
  }
}

fragment ContactDeleteFailureFields on ContactDeleteFailure {
  key
  contactId
  reason
}

mutation contactDeleteBulk(\$ids: [Int!]!) {
  contactDeleteBulk(ids: \$ids) {
    ...ContactBulkDeleteResponseFields
  }
}`;
