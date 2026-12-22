/* Auto-generated. Do not edit. */
export const document: string = `fragment GuidedSellingConversationFields on GuidedSellingConversation {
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

fragment GuidedSellingConversationTurnResponseFields on GuidedSellingConversationTurnResponse {
  items {
    ...GuidedSellingConversationTurnFields
  }
  itemsFound
  offset
  page
  pages
  start
  end
}

fragment GuidedSellingConversationTurnFields on GuidedSellingConversationTurn {
  index
  createdAt
  cacheClass
  answers {
    ...GuidedSellingConversationAnswerFields
  }
  question {
    ...GuidedSellingQuestionFields
  }
  advice {
    ...GuidedSellingAdviceFields
  }
  error {
    ...GuidedSellingTurnErrorFields
  }
  modelCalls {
    ...GuidedSellingModelCallFields
  }
}

fragment GuidedSellingConversationAnswerFields on GuidedSellingConversationAnswer {
  questionId
  question
  optionId
  answer
  typed
}

fragment GuidedSellingQuestionFields on GuidedSellingQuestion {
  version
  questionId
  question
  acknowledgement
  options {
    ...GuidedSellingOptionFields
  }
  freeTextAllowed
}

fragment GuidedSellingOptionFields on GuidedSellingOption {
  optionId
  label
}

fragment GuidedSellingAdviceFields on GuidedSellingAdvice {
  version
  headline
  items {
    ...GuidedSellingAdviceItemFields
  }
}

fragment GuidedSellingAdviceItemFields on GuidedSellingAdviceItem {
  productId
  reason
  clusterId
  options {
    ...GuidedSellingAdviceOptionFields
  }
  addOns {
    ...GuidedSellingAdviceAddOnFields
  }
}

fragment GuidedSellingAdviceOptionFields on GuidedSellingAdviceOption {
  clusterOptionId
  productId
  quantity
  isRequired
}

fragment GuidedSellingAdviceAddOnFields on GuidedSellingAdviceAddOn {
  productId
  quantity
  reason
}

fragment GuidedSellingTurnErrorFields on GuidedSellingTurnError {
  code
  reason
  retryable
}

fragment GuidedSellingModelCallFields on GuidedSellingModelCall {
  id
  createdAt
  speculative
  model
  effort
  attempt
  outcome
  inputTokens
  outputTokens
  cacheReadInputTokens
  cacheCreationInputTokens
  latencyMs
}

query guidedSellingConversation(\$id: ID!, \$turnsInput: GuidedSellingConversationTurnSearchInput) {
  guidedSellingConversation(id: \$id) {
    ...GuidedSellingConversationFields
    turns(input: \$turnsInput) {
      ...GuidedSellingConversationTurnResponseFields
    }
  }
}`;
