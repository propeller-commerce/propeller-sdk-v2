/* Auto-generated. Do not edit. */
export const document: string = `fragment LocalizedStringFields on LocalizedString {
  language
  value
}

mutation machineAssignCustomers(\$input: MachineCustomersInput!) {
  machineAssignCustomers(input: \$input) {
    id
    rootId
    visibility
    name {
      ...LocalizedStringFields
    }
  }
}`;
