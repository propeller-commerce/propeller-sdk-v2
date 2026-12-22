import { BulkResponseData } from '../type/BulkResponseData';
import { MachineAssignmentsBulkUpdateInput } from '../type/MachineAssignmentsBulkUpdateInput';
import { MachineBulkUpsertInput } from '../type/MachineBulkUpsertInput';
import { MachineBulkUpsertResult } from '../type/MachineBulkUpsertResult';
import { MachineCompaniesInput } from '../type/MachineCompaniesInput';
import { MachineCustomersInput } from '../type/MachineCustomersInput';
import { SparePart } from '../type/SparePart';
import { SparePartsMachine } from '../type/SparePartsMachine';
import { SparePartsMachineResponse } from '../type/SparePartsMachineResponse';
import { GraphQLClient, GraphQLFetchOptions } from '../client/GraphQLClient';
import { runOperation } from './runOperation';
import { document as machineDoc } from '../generated/operations/machine';
import { document as machinesDoc } from '../generated/operations/machines';
import { document as machineCreateDoc } from '../generated/operations/machineCreate';
import { document as machineUpsertDoc } from '../generated/operations/machineUpsert';
import { document as machineUpdateDoc } from '../generated/operations/machineUpdate';
import { document as machineDeleteDoc } from '../generated/operations/machineDelete';
import { document as machineAddPartsDoc } from '../generated/operations/machineAddParts';
import { document as machineRemovePartsDoc } from '../generated/operations/machineRemoveParts';
import { document as machineMoveDoc } from '../generated/operations/machineMove';
import { document as machineMoveAboveDoc } from '../generated/operations/machineMoveAbove';
import { document as machineMoveBelowDoc } from '../generated/operations/machineMoveBelow';
import { document as machineMoveToTopDoc } from '../generated/operations/machineMoveToTop';
import { document as machineMoveToBottomDoc } from '../generated/operations/machineMoveToBottom';
import { document as machineBulkUpsertDoc } from '../generated/operations/machineBulkUpsert';
import { document as machineAssignCompaniesDoc } from '../generated/operations/machineAssignCompanies';
import { document as machineUnassignCompaniesDoc } from '../generated/operations/machineUnassignCompanies';
import { document as machineAssignCustomersDoc } from '../generated/operations/machineAssignCustomers';
import { document as machineUnassignCustomersDoc } from '../generated/operations/machineUnassignCustomers';
import { document as machineAssignmentsBulkUpdateDoc } from '../generated/operations/machineAssignmentsBulkUpdate';
import { document as sparePartMoveAboveDoc } from '../generated/operations/sparePartMoveAbove';
import { document as sparePartMoveBelowDoc } from '../generated/operations/sparePartMoveBelow';
import { document as sparePartMoveToTopDoc } from '../generated/operations/sparePartMoveToTop';
import { document as sparePartMoveToBottomDoc } from '../generated/operations/sparePartMoveToBottom';
import type { MachineAddPartsVariables, MachineDeleteVariables, MachineMoveAboveVariables, MachineMoveBelowVariables, MachineMoveToBottomVariables, MachineMoveToTopVariables, MachineMoveVariables, MachineRemovePartsVariables, MachineUpdateVariables, SparePartMoveAboveVariables, SparePartMoveBelowVariables } from '../generated/operationVariables';
import type { MachineCreateVariables, MachineUpsertVariables, MachineVariables, MachinesVariables } from '../generated/operationVariables';
/**
 Service for managing machines (spare parts machines)
 */
export function machineService(client: GraphQLClient) {
  return {
    /**
       Retrieves a specific machine
       * @param variables Variables for the machine query
       *  - id: string - Machine ID to fetch
       *  - slug: string - Machine slug to fetch
       *  - source / sourceId: string - External source / source identifier pair
       *  - language: string - Language for localized content
       *  - sparePartsMachineProductSearchInput: SparePartsMachineProductSearchInput -
       *    Search/filter/sort/paging input for the machine's `sparePartProducts`
       *  - priceCalculateProductInput: PriceCalculateProductInput - Price calculation input
       *  - imageSearchFilters: MediaImageProductSearchInput - Image search filters
       *  - imageVariantFilters: TransformationsInput! - Image transformation filters
       * @param fetchOptions Transport-level hints (e.g. cache tags). Never serialised
       *   into the request body.
       * @returns Promise<SparePartsMachine> Machine data
       */
    async getMachine(variables: MachineVariables, fetchOptions?: GraphQLFetchOptions): Promise<SparePartsMachine> {
      const language = variables.language ?? client.getDefaultLanguage();
      const result = await runOperation<{ machine: SparePartsMachine }>(client, machineDoc, 'machine', { ...variables, language }, fetchOptions);
      return result.data.machine as SparePartsMachine;
    },
    /**
       Retrieves machines with search criteria
       * @param variables Search input parameters
       * @param fetchOptions Transport-level hints (e.g. cache tags). Never serialised
       *   into the request body.
       * @returns Promise<SparePartsMachineResponse> Machines response
       */
    async getMachines(variables: MachinesVariables, fetchOptions?: GraphQLFetchOptions): Promise<SparePartsMachineResponse> {
      const language = variables.language ?? client.getDefaultLanguage();
      const result = await runOperation<{ machines: SparePartsMachineResponse }>(client, machinesDoc, 'machines', { ...variables, language }, fetchOptions);
      return result.data.machines as SparePartsMachineResponse;
    },
    /**
       Creates a new machine
       * @param variables Machine creation input
       * @returns Promise<SparePartsMachine> The created machine
       */
    async createMachine(variables: MachineCreateVariables): Promise<SparePartsMachine> {
      const result = await runOperation<{ machineCreate: SparePartsMachine }>(client, machineCreateDoc, 'machineCreate', { ...variables, language: variables.language ?? client.getDefaultLanguage() });
      return result.data.machineCreate as SparePartsMachine;
    },
    /**
       Updates an existing machine
       * @param variables Machine update input
       * @returns Promise<SparePartsMachine> The updated machine
       */
    async updateMachine(variables: MachineUpsertVariables): Promise<SparePartsMachine> {
      const result = await runOperation<{ machineUpsert: SparePartsMachine }>(client, machineUpsertDoc, 'machineUpsert', { ...variables, language: variables.language ?? client.getDefaultLanguage() });
      return result.data.machineUpsert as SparePartsMachine;
    },
    /**
     * Changes one existing machine; fields left out keep their value and child machines are not touched.
     * Name the machine by `id`, or by `source` and `sourceId`.
     * `updateMachine` is the older create-or-update call (`machineUpsert`).
     * @param variables Variables of the `machineUpdate` operation
     */
    async patchMachine(variables: MachineUpdateVariables): Promise<SparePartsMachine> {
      const result = await runOperation<{ machineUpdate: SparePartsMachine }>(client, machineUpdateDoc, 'machineUpdate', { ...variables, language: variables.language ?? client.getDefaultLanguage() });
      return result.data.machineUpdate;
    },
    /**
     * Deletes a machine and everything below it. Name the machine by `id`, or by `source` and `sourceId`.
     * @param variables Variables of the `machineDelete` operation
     */
    async deleteMachine(variables: MachineDeleteVariables): Promise<boolean> {
      const result = await runOperation<{ machineDelete: boolean }>(client, machineDeleteDoc, 'machineDelete', variables);
      return result.data.machineDelete;
    },
    /**
     * Adds parts to a machine. A sku the machine already holds is updated: its quantity is replaced, not added up.
     * Name the machine by `id`, or by `source` and `sourceId`.
     * @param variables Variables of the `machineAddParts` operation
     */
    async addMachineParts(variables: MachineAddPartsVariables): Promise<SparePartsMachine> {
      const result = await runOperation<{ machineAddParts: SparePartsMachine }>(client, machineAddPartsDoc, 'machineAddParts', { ...variables, language: variables.language ?? client.getDefaultLanguage() });
      return result.data.machineAddParts;
    },
    /**
     * Removes parts from a machine by sku or part id. Name the machine by `id`, or by `source` and `sourceId`.
     * @param variables Variables of the `machineRemoveParts` operation
     */
    async removeMachineParts(variables: MachineRemovePartsVariables): Promise<SparePartsMachine> {
      const result = await runOperation<{ machineRemoveParts: SparePartsMachine }>(client, machineRemovePartsDoc, 'machineRemoveParts', { ...variables, language: variables.language ?? client.getDefaultLanguage() });
      return result.data.machineRemoveParts;
    },
    /**
     * Moves a machine under another machine of the same top-level machine. Name the machine by `id`, or by `source` and `sourceId`.
     * @param variables Variables of the `machineMove` operation
     */
    async moveMachine(variables: MachineMoveVariables): Promise<SparePartsMachine> {
      const result = await runOperation<{ machineMove: SparePartsMachine }>(client, machineMoveDoc, 'machineMove', { ...variables, language: variables.language ?? client.getDefaultLanguage() });
      return result.data.machineMove;
    },
    /**
     * Places a machine directly before a sibling and returns the siblings in their new order.
     * @param variables Variables of the `machineMoveAbove` operation
     */
    async moveMachineAbove(variables: MachineMoveAboveVariables): Promise<SparePartsMachine[]> {
      const result = await runOperation<{ machineMoveAbove: SparePartsMachine[] }>(client, machineMoveAboveDoc, 'machineMoveAbove', variables);
      return result.data.machineMoveAbove;
    },
    /**
     * Places a machine directly after a sibling and returns the siblings in their new order.
     * @param variables Variables of the `machineMoveBelow` operation
     */
    async moveMachineBelow(variables: MachineMoveBelowVariables): Promise<SparePartsMachine[]> {
      const result = await runOperation<{ machineMoveBelow: SparePartsMachine[] }>(client, machineMoveBelowDoc, 'machineMoveBelow', variables);
      return result.data.machineMoveBelow;
    },
    /**
     * Places a machine before all its siblings and returns them in their new order.
     * @param variables Variables of the `machineMoveToTop` operation
     */
    async moveMachineToTop(variables: MachineMoveToTopVariables): Promise<SparePartsMachine[]> {
      const result = await runOperation<{ machineMoveToTop: SparePartsMachine[] }>(client, machineMoveToTopDoc, 'machineMoveToTop', variables);
      return result.data.machineMoveToTop;
    },
    /**
     * Places a machine after all its siblings and returns them in their new order.
     * @param variables Variables of the `machineMoveToBottom` operation
     */
    async moveMachineToBottom(variables: MachineMoveToBottomVariables): Promise<SparePartsMachine[]> {
      const result = await runOperation<{ machineMoveToBottom: SparePartsMachine[] }>(client, machineMoveToBottomDoc, 'machineMoveToBottom', variables);
      return result.data.machineMoveToBottom;
    },
    /**
     * Imports a batch of machines, all or nothing. Send the batches of one tenant one at a time.
     * @param input Machines to create or update
     */
    async bulkUpsertMachines(input: MachineBulkUpsertInput): Promise<MachineBulkUpsertResult[]> {
      const result = await runOperation<{ machineBulkUpsert: MachineBulkUpsertResult[] }>(client, machineBulkUpsertDoc, 'machineBulkUpsert', { input });
      return result.data.machineBulkUpsert;
    },
    /**
     * Assigns companies to a top-level machine.
     * @param input Machine and company ids
     */
    async assignMachineCompanies(input: MachineCompaniesInput): Promise<SparePartsMachine> {
      const result = await runOperation<{ machineAssignCompanies: SparePartsMachine }>(client, machineAssignCompaniesDoc, 'machineAssignCompanies', { input });
      return result.data.machineAssignCompanies;
    },
    /**
     * Unassigns companies from a top-level machine.
     * @param input Machine and company ids
     */
    async unassignMachineCompanies(input: MachineCompaniesInput): Promise<SparePartsMachine> {
      const result = await runOperation<{ machineUnassignCompanies: SparePartsMachine }>(client, machineUnassignCompaniesDoc, 'machineUnassignCompanies', { input });
      return result.data.machineUnassignCompanies;
    },
    /**
     * Assigns customers to a top-level machine.
     * @param input Machine and customer ids
     */
    async assignMachineCustomers(input: MachineCustomersInput): Promise<SparePartsMachine> {
      const result = await runOperation<{ machineAssignCustomers: SparePartsMachine }>(client, machineAssignCustomersDoc, 'machineAssignCustomers', { input });
      return result.data.machineAssignCustomers;
    },
    /**
     * Unassigns customers from a top-level machine.
     * @param input Machine and customer ids
     */
    async unassignMachineCustomers(input: MachineCustomersInput): Promise<SparePartsMachine> {
      const result = await runOperation<{ machineUnassignCustomers: SparePartsMachine }>(client, machineUnassignCustomersDoc, 'machineUnassignCustomers', { input });
      return result.data.machineUnassignCustomers;
    },
    /**
     * Changes the assignments of many top-level machines at once, all or nothing.
     * @param input Assignment changes per machine
     */
    async bulkUpdateMachineAssignments(input: MachineAssignmentsBulkUpdateInput): Promise<BulkResponseData> {
      const result = await runOperation<{ machineAssignmentsBulkUpdate: BulkResponseData }>(client, machineAssignmentsBulkUpdateDoc, 'machineAssignmentsBulkUpdate', { input });
      return result.data.machineAssignmentsBulkUpdate;
    },
    /**
     * Places a part directly before another part of the same machine and returns the parts in their new order.
     * @param variables Variables of the `sparePartMoveAbove` operation
     */
    async moveSparePartAbove(variables: SparePartMoveAboveVariables): Promise<SparePart[]> {
      const result = await runOperation<{ sparePartMoveAbove: SparePart[] }>(client, sparePartMoveAboveDoc, 'sparePartMoveAbove', variables);
      return result.data.sparePartMoveAbove;
    },
    /**
     * Places a part directly after another part of the same machine and returns the parts in their new order.
     * @param variables Variables of the `sparePartMoveBelow` operation
     */
    async moveSparePartBelow(variables: SparePartMoveBelowVariables): Promise<SparePart[]> {
      const result = await runOperation<{ sparePartMoveBelow: SparePart[] }>(client, sparePartMoveBelowDoc, 'sparePartMoveBelow', variables);
      return result.data.sparePartMoveBelow;
    },
    /**
     * Places a part first in its machine and returns the parts in their new order.
     * @param id Part id
     */
    async moveSparePartToTop(id: string): Promise<SparePart[]> {
      const result = await runOperation<{ sparePartMoveToTop: SparePart[] }>(client, sparePartMoveToTopDoc, 'sparePartMoveToTop', { id });
      return result.data.sparePartMoveToTop;
    },
    /**
     * Places a part last in its machine and returns the parts in their new order.
     * @param id Part id
     */
    async moveSparePartToBottom(id: string): Promise<SparePart[]> {
      const result = await runOperation<{ sparePartMoveToBottom: SparePart[] }>(client, sparePartMoveToBottomDoc, 'sparePartMoveToBottom', { id });
      return result.data.sparePartMoveToBottom;
    },
  };
}

/**
 * Backwards-compatible class form. New code should call `machineService(client)`.
 */
export class MachineService {
  private readonly _svc: ReturnType<typeof machineService>;
  constructor(client: GraphQLClient) { this._svc = machineService(client); }
  /**
   * Retrieves a specific machine
   * @param variables Variables for the machine query
   * @param fetchOptions Transport-level hints (e.g. cache tags)
   */
  getMachine(variables: MachineVariables, fetchOptions?: GraphQLFetchOptions): Promise<SparePartsMachine> { return this._svc.getMachine(variables, fetchOptions); }
  /**
   * Retrieves machines with search criteria
   * @param variables Search input parameters
   * @param fetchOptions Transport-level hints (e.g. cache tags)
   */
  getMachines(variables: MachinesVariables, fetchOptions?: GraphQLFetchOptions): Promise<SparePartsMachineResponse> { return this._svc.getMachines(variables, fetchOptions); }
  /**
   * Creates a new machine
   * @param variables Machine creation input
   */
  createMachine(variables: MachineCreateVariables): Promise<SparePartsMachine> { return this._svc.createMachine(variables); }
  /**
   * Updates an existing machine
   * @param variables Machine update input
   */
  updateMachine(variables: MachineUpsertVariables): Promise<SparePartsMachine> { return this._svc.updateMachine(variables); }
  /**
   * Changes one existing machine; fields left out keep their value and child machines are not touched.
   * Name the machine by `id`, or by `source` and `sourceId`.
   * `updateMachine` is the older create-or-update call (`machineUpsert`).
   * @param variables Variables of the `machineUpdate` operation
   */
  patchMachine(variables: MachineUpdateVariables): Promise<SparePartsMachine> { return this._svc.patchMachine(variables); }
  /**
   * Deletes a machine and everything below it. Name the machine by `id`, or by `source` and `sourceId`.
   * @param variables Variables of the `machineDelete` operation
   */
  deleteMachine(variables: MachineDeleteVariables): Promise<boolean> { return this._svc.deleteMachine(variables); }
  /**
   * Adds parts to a machine. A sku the machine already holds is updated: its quantity is replaced, not added up.
   * Name the machine by `id`, or by `source` and `sourceId`.
   * @param variables Variables of the `machineAddParts` operation
   */
  addMachineParts(variables: MachineAddPartsVariables): Promise<SparePartsMachine> { return this._svc.addMachineParts(variables); }
  /**
   * Removes parts from a machine by sku or part id. Name the machine by `id`, or by `source` and `sourceId`.
   * @param variables Variables of the `machineRemoveParts` operation
   */
  removeMachineParts(variables: MachineRemovePartsVariables): Promise<SparePartsMachine> { return this._svc.removeMachineParts(variables); }
  /**
   * Moves a machine under another machine of the same top-level machine. Name the machine by `id`, or by `source` and `sourceId`.
   * @param variables Variables of the `machineMove` operation
   */
  moveMachine(variables: MachineMoveVariables): Promise<SparePartsMachine> { return this._svc.moveMachine(variables); }
  /**
   * Places a machine directly before a sibling and returns the siblings in their new order.
   * @param variables Variables of the `machineMoveAbove` operation
   */
  moveMachineAbove(variables: MachineMoveAboveVariables): Promise<SparePartsMachine[]> { return this._svc.moveMachineAbove(variables); }
  /**
   * Places a machine directly after a sibling and returns the siblings in their new order.
   * @param variables Variables of the `machineMoveBelow` operation
   */
  moveMachineBelow(variables: MachineMoveBelowVariables): Promise<SparePartsMachine[]> { return this._svc.moveMachineBelow(variables); }
  /**
   * Places a machine before all its siblings and returns them in their new order.
   * @param variables Variables of the `machineMoveToTop` operation
   */
  moveMachineToTop(variables: MachineMoveToTopVariables): Promise<SparePartsMachine[]> { return this._svc.moveMachineToTop(variables); }
  /**
   * Places a machine after all its siblings and returns them in their new order.
   * @param variables Variables of the `machineMoveToBottom` operation
   */
  moveMachineToBottom(variables: MachineMoveToBottomVariables): Promise<SparePartsMachine[]> { return this._svc.moveMachineToBottom(variables); }
  /**
   * Imports a batch of machines, all or nothing. Send the batches of one tenant one at a time.
   * @param input Machines to create or update
   */
  bulkUpsertMachines(input: MachineBulkUpsertInput): Promise<MachineBulkUpsertResult[]> { return this._svc.bulkUpsertMachines(input); }
  /**
   * Assigns companies to a top-level machine.
   * @param input Machine and company ids
   */
  assignMachineCompanies(input: MachineCompaniesInput): Promise<SparePartsMachine> { return this._svc.assignMachineCompanies(input); }
  /**
   * Unassigns companies from a top-level machine.
   * @param input Machine and company ids
   */
  unassignMachineCompanies(input: MachineCompaniesInput): Promise<SparePartsMachine> { return this._svc.unassignMachineCompanies(input); }
  /**
   * Assigns customers to a top-level machine.
   * @param input Machine and customer ids
   */
  assignMachineCustomers(input: MachineCustomersInput): Promise<SparePartsMachine> { return this._svc.assignMachineCustomers(input); }
  /**
   * Unassigns customers from a top-level machine.
   * @param input Machine and customer ids
   */
  unassignMachineCustomers(input: MachineCustomersInput): Promise<SparePartsMachine> { return this._svc.unassignMachineCustomers(input); }
  /**
   * Changes the assignments of many top-level machines at once, all or nothing.
   * @param input Assignment changes per machine
   */
  bulkUpdateMachineAssignments(input: MachineAssignmentsBulkUpdateInput): Promise<BulkResponseData> { return this._svc.bulkUpdateMachineAssignments(input); }
  /**
   * Places a part directly before another part of the same machine and returns the parts in their new order.
   * @param variables Variables of the `sparePartMoveAbove` operation
   */
  moveSparePartAbove(variables: SparePartMoveAboveVariables): Promise<SparePart[]> { return this._svc.moveSparePartAbove(variables); }
  /**
   * Places a part directly after another part of the same machine and returns the parts in their new order.
   * @param variables Variables of the `sparePartMoveBelow` operation
   */
  moveSparePartBelow(variables: SparePartMoveBelowVariables): Promise<SparePart[]> { return this._svc.moveSparePartBelow(variables); }
  /**
   * Places a part first in its machine and returns the parts in their new order.
   * @param id Part id
   */
  moveSparePartToTop(id: string): Promise<SparePart[]> { return this._svc.moveSparePartToTop(id); }
  /**
   * Places a part last in its machine and returns the parts in their new order.
   * @param id Part id
   */
  moveSparePartToBottom(id: string): Promise<SparePart[]> { return this._svc.moveSparePartToBottom(id); }
}
