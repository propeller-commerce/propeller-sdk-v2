/* Auto-generated. Do not edit. */
export const document: string = `fragment GuidedSellingFlowFields on GuidedSellingFlow {
  id
  name
  active
  version
  createdAt
  lastModifiedAt
  createdBy
  lastModifiedBy
}

query guidedSellingFlow(\$id: ID!) {
  guidedSellingFlow(id: \$id) {
    ...GuidedSellingFlowFields
  }
}`;
