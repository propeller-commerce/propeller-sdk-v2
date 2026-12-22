/* Auto-generated. Do not edit. */
export const document: string = `fragment GuidedSellingFlowStatsFields on GuidedSellingFlowStats {
  flowId
  version
  conversations
  adviceReached
  converted
  productsConverted
}

query guidedSellingFlowStats(\$flowId: ID!, \$input: GuidedSellingFlowStatsInput) {
  guidedSellingFlowStats(flowId: \$flowId, input: \$input) {
    ...GuidedSellingFlowStatsFields
  }
}`;
