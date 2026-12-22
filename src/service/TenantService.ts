import { TenantCreationInput } from '../type/TenantCreationInput';
import { TenantCreationResult } from '../type/TenantCreationResult';
import { TenantTeardownInput } from '../type/TenantTeardownInput';
import { TenantTeardownResult } from '../type/TenantTeardownResult';
import { Tenant } from '../type/Tenant';
import { TenantUpdateInput } from '../type/TenantUpdateInput';
import { GraphQLClient } from '../client/GraphQLClient';
import { runOperation } from './runOperation';
import { document as tenantDoc } from '../generated/operations/tenant';
import { document as tenantUpdateDoc } from '../generated/operations/tenantUpdate';
import { document as tenantCreationInitiateDoc } from '../generated/operations/tenantCreationInitiate';
import { document as tenantCreationStatusDoc } from '../generated/operations/tenantCreationStatus';
import { document as tenantTeardownInitiateDoc } from '../generated/operations/tenantTeardownInitiate';
import { document as tenantTeardownStatusDoc } from '../generated/operations/tenantTeardownStatus';
/**
 Service class for Tenant-related GraphQL operations
 */
export function tenantService(client: GraphQLClient) {
  return {
    /**
       Fetches the current tenant
       * @returns Promise<Tenant> The tenant data
       */
    async getTenant(): Promise<Tenant> {
      const result = await runOperation<{ tenant: Tenant }>(client, tenantDoc, 'tenant');
      return result.data.tenant as Tenant;
    },
    /**
       Updates an existing tenant
       * @param id Tenant ID to update
       * @param input Tenant update input data
       * @returns Promise<Tenant> The updated tenant
       */
    async updateTenant(id: string, input: TenantUpdateInput): Promise<Tenant> {
      const result = await runOperation<{ tenantUpdate: Tenant }>(client, tenantUpdateDoc, 'tenantUpdate', { id, input });
      return result.data.tenantUpdate as Tenant;
    },
    /**
     * Starts the creation of a tenant and returns at once. Follow it with `getTenantCreationStatus`.
     * @param input Tenant creation input data
     */
    async initiateTenantCreation(input: TenantCreationInput): Promise<TenantCreationResult> {
      const result = await runOperation<{ tenantCreationInitiate: TenantCreationResult }>(client, tenantCreationInitiateDoc, 'tenantCreationInitiate', { input });
      return result.data.tenantCreationInitiate;
    },
    /**
     * Fetches the state of a tenant creation.
     * @param workflowId Workflow id returned by `initiateTenantCreation`
     */
    async getTenantCreationStatus(workflowId: string): Promise<TenantCreationResult> {
      const result = await runOperation<{ tenantCreationStatus: TenantCreationResult }>(client, tenantCreationStatusDoc, 'tenantCreationStatus', { workflowId });
      return result.data.tenantCreationStatus;
    },
    /**
     * Starts the permanent removal of a tenant with all its data and returns at once.
     * Follow it with `getTenantTeardownStatus`.
     * @param input Tenant teardown input data
     */
    async initiateTenantTeardown(input: TenantTeardownInput): Promise<TenantTeardownResult> {
      const result = await runOperation<{ tenantTeardownInitiate: TenantTeardownResult }>(client, tenantTeardownInitiateDoc, 'tenantTeardownInitiate', { input });
      return result.data.tenantTeardownInitiate;
    },
    /**
     * Fetches the state of a tenant teardown.
     * @param workflowId Workflow id returned by `initiateTenantTeardown`
     */
    async getTenantTeardownStatus(workflowId: string): Promise<TenantTeardownResult> {
      const result = await runOperation<{ tenantTeardownStatus: TenantTeardownResult }>(client, tenantTeardownStatusDoc, 'tenantTeardownStatus', { workflowId });
      return result.data.tenantTeardownStatus;
    },
  };
}

/**
 * Backwards-compatible class form. New code should call `tenantService(client)`.
 */
export class TenantService {
  private readonly _svc: ReturnType<typeof tenantService>;
  constructor(client: GraphQLClient) { this._svc = tenantService(client); }
  /**
   * Fetches the current tenant
   */
  getTenant(): Promise<Tenant> { return this._svc.getTenant(); }
  /**
   * Updates an existing tenant
   * @param id Tenant ID to update
   * @param input Tenant update input data
   */
  updateTenant(id: string, input: TenantUpdateInput): Promise<Tenant> { return this._svc.updateTenant(id, input); }
  /**
   * Starts the creation of a tenant and returns at once. Follow it with `getTenantCreationStatus`.
   * @param input Tenant creation input data
   */
  initiateTenantCreation(input: TenantCreationInput): Promise<TenantCreationResult> { return this._svc.initiateTenantCreation(input); }
  /**
   * Fetches the state of a tenant creation.
   * @param workflowId Workflow id returned by `initiateTenantCreation`
   */
  getTenantCreationStatus(workflowId: string): Promise<TenantCreationResult> { return this._svc.getTenantCreationStatus(workflowId); }
  /**
   * Starts the permanent removal of a tenant with all its data and returns at once.
   * Follow it with `getTenantTeardownStatus`.
   * @param input Tenant teardown input data
   */
  initiateTenantTeardown(input: TenantTeardownInput): Promise<TenantTeardownResult> { return this._svc.initiateTenantTeardown(input); }
  /**
   * Fetches the state of a tenant teardown.
   * @param workflowId Workflow id returned by `initiateTenantTeardown`
   */
  getTenantTeardownStatus(workflowId: string): Promise<TenantTeardownResult> { return this._svc.getTenantTeardownStatus(workflowId); }
}
