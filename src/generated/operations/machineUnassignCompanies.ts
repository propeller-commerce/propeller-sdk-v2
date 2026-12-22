/* Auto-generated. Do not edit. */
export const document: string = `fragment LocalizedStringFields on LocalizedString {
  language
  value
}

mutation machineUnassignCompanies(\$input: MachineCompaniesInput!) {
  machineUnassignCompanies(input: \$input) {
    id
    rootId
    visibility
    name {
      ...LocalizedStringFields
    }
  }
}`;
