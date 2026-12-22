/* Auto-generated. Do not edit. */
export const document: string = `fragment TenantCreationResultFields on TenantCreationResult {
  workflowId
  status
  tenantId
}

query tenantCreationStatus(\$workflowId: String!) {
  tenantCreationStatus(workflowId: \$workflowId) {
    ...TenantCreationResultFields
  }
}`;
