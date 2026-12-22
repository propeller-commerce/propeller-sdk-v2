/* Auto-generated. Do not edit. */
export const document: string = `fragment TenantCreationResultFields on TenantCreationResult {
  workflowId
  status
  tenantId
}

mutation tenantCreationInitiate(\$input: TenantCreationInput!) {
  tenantCreationInitiate(input: \$input) {
    ...TenantCreationResultFields
  }
}`;
