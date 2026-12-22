/**
 An external object that outlived the tenant because the teardown could not remove it.
The API key it belonged to is gone either way, so this is the only record that something is left behind.
 */
export interface TenantTeardownOrphanedExternal {
  /** What was left behind: `APISIX_CONSUMER` or `KEYCLOAK_CLIENT`. */
  kind: string;
  /** Consumer id or Keycloak clientId, so it can be removed by hand. */
  id: string;
  /** Why it could not be removed. */
  reason: string;
}
