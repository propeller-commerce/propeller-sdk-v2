/* Auto-generated. Do not edit. */
export const document: string = `fragment GuidedSellingFlowResponseFields on GuidedSellingFlowResponse {
  items {
    ...GuidedSellingFlowFields
  }
  itemsFound
  offset
  page
  pages
  start
  end
}

fragment GuidedSellingFlowFields on GuidedSellingFlow {
  id
  name
  active
  version
  createdAt
  lastModifiedAt
  createdBy
  lastModifiedBy
}

query guidedSellingFlows(\$input: GuidedSellingFlowSearchInput) {
  guidedSellingFlows(input: \$input) {
    ...GuidedSellingFlowResponseFields
  }
}`;
