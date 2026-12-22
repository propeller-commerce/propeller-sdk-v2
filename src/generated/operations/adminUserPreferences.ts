/* Auto-generated. Do not edit. */
export const document: string = `fragment AdminUserPreferenceResponseFields on AdminUserPreferenceResponse {
  items {
    ...AdminUserPreferenceFields
  }
  itemsFound
  offset
  page
  pages
  start
  end
}

fragment AdminUserPreferenceFields on AdminUserPreference {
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

query adminUserPreferences(\$input: AdminUserPreferenceSearchInput) {
  adminUserPreferences(input: \$input) {
    ...AdminUserPreferenceResponseFields
  }
}`;
