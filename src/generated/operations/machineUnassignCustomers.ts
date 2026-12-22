/* Auto-generated. Do not edit. */
export const document: string = `fragment LocalizedStringFields on LocalizedString {
  language
  value
}

mutation machineUnassignCustomers(\$input: MachineCustomersInput!) {
  machineUnassignCustomers(input: \$input) {
    id
    rootId
    visibility
    name {
      ...LocalizedStringFields
    }
  }
}`;
