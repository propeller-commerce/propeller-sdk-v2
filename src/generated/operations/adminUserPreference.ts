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

query adminUserPreference(\$id: ID!) {
  adminUserPreference(id: \$id) {
    ...AdminUserPreferenceFields
  }
}`;
