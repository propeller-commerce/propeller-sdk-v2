/* Auto-generated. Do not edit. */
export const document: string = `fragment AttributeDescriptionBulkDeleteResponseFields on AttributeDescriptionBulkDeleteResponse {
  deletedIds
  failedIds
  failures {
    ...AttributeDescriptionDeleteFailureFields
  }
}

fragment AttributeDescriptionDeleteFailureFields on AttributeDescriptionDeleteFailure {
  attributeDescriptionId
  reason
  name
  attributeClass
  usage {
    ...AttributeDescriptionUsageBreakdownFields
  }
}

fragment AttributeDescriptionUsageBreakdownFields on AttributeDescriptionUsageBreakdown {
  values
  carts
  tenders
}

mutation attributeDescriptionDeleteBulk(\$ids: [String!]!) {
  attributeDescriptionDeleteBulk(ids: \$ids) {
    ...AttributeDescriptionBulkDeleteResponseFields
  }
}`;
