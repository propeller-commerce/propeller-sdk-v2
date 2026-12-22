/* Auto-generated. Do not edit. */
export const document: string = `fragment LocalizedStringFields on LocalizedString {
  language
  value
}

mutation machineAssignCompanies(\$input: MachineCompaniesInput!) {
  machineAssignCompanies(input: \$input) {
    id
    rootId
    visibility
    name {
      ...LocalizedStringFields
    }
  }
}`;
