import { TenantMailjetInput } from './TenantMailjetInput';
/**
 Mail provider configuration for the tenant. One sub-object per provider so further providers can be added without breaking the schema.
 */
export interface TenantMailConfigInput {
  /** Mailjet credentials. */
  mailjet?: TenantMailjetInput;
}
