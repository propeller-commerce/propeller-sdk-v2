/* Auto-generated. Do not edit. */
export const document: string = `fragment ShipmentItemFields on ShipmentItem {
  id
  createdAt
  lastModifiedAt
  name
  sku
  quantity
  shipmentId
  orderItemId
  warnings {
    ...ShipmentWarningFields
  }
}

fragment ShipmentWarningFields on ShipmentWarning {
  code
  orderItemId
  orderedQuantity
  shippedQuantity
}

mutation shipmentItemCreate(\$input: ShipmentItemCreateInput!) {
  shipmentItemCreate(input: \$input) {
    ...ShipmentItemFields
  }
}`;
