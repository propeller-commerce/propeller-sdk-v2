/* Auto-generated. Do not edit. */
export const document: string = `fragment LocalizedStringFields on LocalizedString {
  language
  value
}

mutation machineMoveAbove(\$id: ID, \$source: String, \$sourceId: String, \$targetId: ID, \$targetSource: String, \$targetSourceId: String) {
  machineMoveAbove(
    id: \$id
    source: \$source
    sourceId: \$sourceId
    targetId: \$targetId
    targetSource: \$targetSource
    targetSourceId: \$targetSourceId
  ) {
    id
    parentId
    rootId
    sortOrder
    name {
      ...LocalizedStringFields
    }
  }
}`;
