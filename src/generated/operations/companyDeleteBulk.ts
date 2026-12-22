/* Auto-generated. Do not edit. */
export const document: string = `fragment CompanyBulkDeleteResponseFields on CompanyBulkDeleteResponse {
  deletedIds
  failedIds
  failures {
    ...CompanyDeleteFailureFields
  }
}

fragment CompanyDeleteFailureFields on CompanyDeleteFailure {
  key
  companyId
  reason
}

mutation companyDeleteBulk(\$ids: [Int!]!) {
  companyDeleteBulk(ids: \$ids) {
    ...CompanyBulkDeleteResponseFields
  }
}`;
