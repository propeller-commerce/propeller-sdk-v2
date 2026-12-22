/* Auto-generated. Do not edit. */
export const document: string = `fragment GuidedSellingQuestionFields on GuidedSellingQuestion {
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

mutation guidedSellingStep(\$input: GuidedSellingStepInput!) {
  guidedSellingStep(input: \$input) {
    __typename
    ... on GuidedSellingQuestion {
      ...GuidedSellingQuestionFields
    }
    ... on GuidedSellingAdvice {
      ...GuidedSellingAdviceFields
    }
  }
}`;
