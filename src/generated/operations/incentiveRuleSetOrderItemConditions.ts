/* Auto-generated. Do not edit. */
export const document: string = `fragment BusinessRuleFields on BusinessRule {
  id
  type
  name {
    ...LocalizedStringFields
  }
  edges {
    id
    sourceId
    targetId
    type
  }
  nodes {
    type
    id
    name
    description
  }
  createdAt
  updatedAt
  jdm
  active
  channelIds
  description {
    ...LocalizedStringFields
  }
  validFrom
  validUntil
}

fragment LocalizedStringFields on LocalizedString {
  language
  value
}

mutation incentiveRuleSetOrderItemConditions(\$input: IncentiveRuleOrderItemSetCellInput!) {
  incentiveRuleSetOrderItemConditions(input: \$input) {
    ...BusinessRuleFields
  }
}`;
