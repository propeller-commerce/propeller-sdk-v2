/* Auto-generated. Do not edit. */
export const document: string = `fragment LocalizedStringFields on LocalizedString {
  language
  value
}

mutation machineMoveToTop(\$id: ID, \$source: String, \$sourceId: String) {
  machineMoveToTop(id: \$id, source: \$source, sourceId: \$sourceId) {
    id
    parentId
    rootId
    sortOrder
    name {
      ...LocalizedStringFields
    }
  }
}`;
