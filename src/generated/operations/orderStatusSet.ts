/* Auto-generated. Do not edit. */
export const document: string = `fragment OrderStatusSetFields on OrderStatusSet {
  id
  name
  description
  orderStatuses {
    id
    name
    code
    type
    orderType
    description
    priority
    isDefault
    isPublic
    isEditable
    isDeletable
    createdAt
    lastModifiedAt
  }
  priority
}

query orderStatusSet(\$input: OrderStatusSetSearchByInput!) {
  orderStatusSet(input: \$input) {
    ...OrderStatusSetFields
  }
}`;
