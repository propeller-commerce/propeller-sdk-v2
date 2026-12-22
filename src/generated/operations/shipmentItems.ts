/* Auto-generated. Do not edit. */
export const document: string = `fragment ShipmentItemResponseFields on ShipmentItemResponse {
  items {
    ...ShipmentItemFields
  }
  itemsFound
  offset
  page
  pages
  start
  end
}

fragment ShipmentItemFields on ShipmentItem {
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

query shipmentItems(\$input: ShipmentItemSearchInput) {
  shipmentItems(input: \$input) {
    ...ShipmentItemResponseFields
  }
}`;
