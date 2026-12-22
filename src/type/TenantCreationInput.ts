import { TenantCreationAdminUserInput } from './TenantCreationAdminUserInput';
import { TenantCreationConfigInput } from './TenantCreationConfigInput';
import { TenantMailConfigInput } from './TenantMailConfigInput';
/**
 Input for creation a whole tenant from scratch via a workflow.
Collects the tenant name, tenant config, optional mail provider credentials, and the optional initial back-office user.
 */
export interface TenantCreationInput {
  /** Tenant name. Used to derive the tenant id and as the display name.
4-20 characters; letters, digits and hyphens only. */
  tenantName: string;
  /** Tenant-level configuration. */
  config: TenantCreationConfigInput;
  /** Mail provider credentials, stored in the per-tenant secret config. Omit to seed empty credentials. */
  mailConfig?: TenantMailConfigInput;
  /** Initial back-office user. When provided, the user is created (or an existing one is linked to the tenant); a newly created user is granted owner roles and emailed an invitation. */
  initialAdminUser?: TenantCreationAdminUserInput;
}
