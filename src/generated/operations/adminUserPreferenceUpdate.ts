/* Auto-generated. Do not edit. */
export const document: string = `fragment AdminUserPreferenceFields on AdminUserPreference {
  id
  type
  key
  value
  createdAt
  lastModifiedAt
  scope
  adminUser {
    id
    email
    firstName
    middleName
    lastName
  }
}

mutation adminUserPreferenceUpdate(\$id: ID!, \$input: AdminUserPreferenceUpdateInput!) {
  adminUserPreferenceUpdate(id: \$id, input: \$input) {
    ...AdminUserPreferenceFields
  }
}`;
