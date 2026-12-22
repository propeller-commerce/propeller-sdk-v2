/* Auto-generated. Do not edit. */
export const document: string = `fragment GuidedSellingConversationResponseFields on GuidedSellingConversationResponse {
  items {
    ...GuidedSellingConversationFields
  }
  itemsFound
  offset
  page
  pages
  start
  end
}

fragment GuidedSellingConversationFields on GuidedSellingConversation {
  id
  flowId
  version
  language
  createdAt
  lastModifiedAt
  turnCount
  completed
  outcomes {
    ...GuidedSellingOutcomeFields
  }
}

fragment GuidedSellingOutcomeFields on GuidedSellingOutcome {
  event
  productId
  quantity
  createdAt
}

query guidedSellingConversations(\$input: GuidedSellingConversationSearchInput) {
  guidedSellingConversations(input: \$input) {
    ...GuidedSellingConversationResponseFields
  }
}`;
