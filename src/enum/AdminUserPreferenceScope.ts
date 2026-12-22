/**
 * @enum AdminUserPreferenceScope
 Where an admin user preference applies. Decides whether the preference follows the user everywhere or only inside one tenant.
 */
export enum AdminUserPreferenceScope {
  /** The preference applies to the admin user in every tenant. */
  GLOBAL = "GLOBAL",
  /** The preference applies to the admin user only inside the tenant of the request it was created with. */
  TENANT = "TENANT",
}
