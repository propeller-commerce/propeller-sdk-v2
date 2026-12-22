/* Auto-generated. Do not edit. */
export const document: string = `fragment TenantTeardownResultFields on TenantTeardownResult {
  workflowId
  status
  tenantId
  cleared {
    ...TenantTeardownClearedServiceFields
  }
  finalizeSteps {
    ...TenantTeardownFinalizeStepFields
  }
  apiKeysRevoked
  orphanedExternals {
    ...TenantTeardownOrphanedExternalFields
  }
  finalized
  failedSteps
}

fragment TenantTeardownClearedServiceFields on TenantTeardownClearedService {
  service
  mutation
  status
  reason
}

fragment TenantTeardownFinalizeStepFields on TenantTeardownFinalizeStep {
  step
  status
  reason
}

fragment TenantTeardownOrphanedExternalFields on TenantTeardownOrphanedExternal {
  kind
  id
  reason
}

mutation tenantTeardownInitiate(\$input: TenantTeardownInput!) {
  tenantTeardownInitiate(input: \$input) {
    ...TenantTeardownResultFields
  }
}`;
