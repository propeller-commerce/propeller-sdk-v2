/* Auto-generated. Do not edit. */
export const document: string = `fragment MediaImageFields on MediaImage {
  id
  productId
  clusterId
  categoryId
  sparePartsMachineId
  alt(language: \$language) {
    ...LocalizedStringFields
  }
  description {
    ...LocalizedStringFields
  }
  tags {
    ...LocalizedStringArrayFields
  }
  type
  createdAt
  lastModifiedAt
  priority
  images {
    language
    originalUrl
    mimeType
  }
  imageVariants(input: \$imageVariantFilters) {
    name
    language
    url
    mimeType
  }
  sources {
    ...SourceFields
  }
}

fragment LocalizedStringFields on LocalizedString {
  language
  value
}

fragment LocalizedStringArrayFields on LocalizedStringArray {
  language
  values
}

fragment SourceFields on Source {
  id
  name
}

mutation mediaImageUpdate(\$input: UpdateMediaImageInput!, \$language: String, \$imageVariantFilters: TransformationsInput!) {
  mediaImageUpdate(input: \$input) {
    ...MediaImageFields
  }
}`;
