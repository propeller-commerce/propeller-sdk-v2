/* Auto-generated. Do not edit. */
export const document: string = `fragment GuidedSellingFlowVersionResponseFields on GuidedSellingFlowVersionResponse {
  items {
    ...GuidedSellingFlowVersionFields
  }
  itemsFound
  offset
  page
  pages
  start
  end
}

fragment GuidedSellingFlowVersionFields on GuidedSellingFlowVersion {
  id
  flowId
  version
  status
  createdAt
  publishedAt
  createdBy
  warmStatus
  warmError
  warmedAt
  content {
    ...GuidedSellingFlowVersionContentFields
  }
}

fragment GuidedSellingFlowVersionContentFields on GuidedSellingFlowVersionContent {
  instruction
  catalogue {
    ...GuidedSellingCatalogueFields
  }
  settings {
    ...GuidedSellingSettingsFields
  }
}

fragment GuidedSellingCatalogueFields on GuidedSellingCatalogue {
  products {
    ...GuidedSellingProductFields
  }
  clusters {
    ...GuidedSellingClusterFields
  }
}

fragment GuidedSellingProductFields on GuidedSellingProduct {
  productId
  sku
  name
  description
  attributes {
    ...GuidedSellingAttributeFields
  }
}

fragment GuidedSellingAttributeFields on GuidedSellingAttribute {
  name
  value
}

fragment GuidedSellingClusterFields on GuidedSellingCluster {
  clusterId
  sku
  name
  description
  attributes {
    ...GuidedSellingAttributeFields
  }
  variants {
    ...GuidedSellingProductFields
  }
  defaultVariantId
  options {
    ...GuidedSellingClusterOptionFields
  }
}

fragment GuidedSellingClusterOptionFields on GuidedSellingClusterOption {
  clusterOptionId
  name
  description
  isRequired
  defaultProductId
  products {
    ...GuidedSellingOptionProductFields
  }
}

fragment GuidedSellingOptionProductFields on GuidedSellingOptionProduct {
  productId
  sku
  name
  description
  attributes {
    ...GuidedSellingAttributeFields
  }
  defaultQuantity
  maxQuantity
}

fragment GuidedSellingSettingsFields on GuidedSellingSettings {
  language
  languages
  opener {
    ...GuidedSellingOpenerFields
  }
  freeText
  maxQuestions
  model {
    ...GuidedSellingModelFields
  }
}

fragment GuidedSellingOpenerFields on GuidedSellingOpener {
  questions {
    ...LocalizedStringFields
  }
  options {
    ...GuidedSellingOpenerOptionFields
  }
}

fragment LocalizedStringFields on LocalizedString {
  language
  value
}

fragment GuidedSellingOpenerOptionFields on GuidedSellingOpenerOption {
  labels {
    ...LocalizedStringFields
  }
}

fragment GuidedSellingModelFields on GuidedSellingModel {
  model
  effort
}

query guidedSellingFlowVersions(\$flowId: ID!, \$input: GuidedSellingFlowVersionSearchInput) {
  guidedSellingFlowVersions(flowId: \$flowId, input: \$input) {
    ...GuidedSellingFlowVersionResponseFields
  }
}`;
