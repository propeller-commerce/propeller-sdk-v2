/* Auto-generated. Do not edit. */
export const document: string = `fragment BusinessRuleFieldDefinitionGroupFields on BusinessRuleFieldDefinitionGroup {
  id
  name
  isRoot
  definitions {
    id
    name {
      ...LocalizedStringFields
    }
    path
    type
    attributeClasses
  }
}

fragment LocalizedStringFields on LocalizedString {
  language
  value
}

query businessRuleFieldDefinitions(\$name: String!, \$includeAttributeExpressions: Boolean) {
  businessRuleFieldDefinitions(
    name: \$name
    includeAttributeExpressions: \$includeAttributeExpressions
  ) {
    ...BusinessRuleFieldDefinitionGroupFields
  }
}`;
