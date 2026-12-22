/* Auto-generated. Do not edit. */
export const document: string = `fragment AddressBulkDeleteResponseFields on AddressBulkDeleteResponse {
  deletedIds
  failedIds
  failures {
    ...AddressDeleteFailureFields
  }
}

fragment AddressDeleteFailureFields on AddressDeleteFailure {
  addressId
  reason
}

mutation companyAddressDeleteBulk(\$input: CompanyAddressBulkDeleteInput!) {
  companyAddressDeleteBulk(input: \$input) {
    ...AddressBulkDeleteResponseFields
  }
}`;
