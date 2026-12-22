/**
 Identifies the tenant to wipe. Deliberately explicit — teardown is never implied from context.
 */
export interface TenantTeardownInput {
  /** Id of the tenant to tear down.
Required even when the caller already has a tenant context: a wipe this destructive must name its target explicitly. */
  tenantId: string;
}
