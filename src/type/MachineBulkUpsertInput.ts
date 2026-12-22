import { MachineNodeUpsertInput } from './MachineNodeUpsertInput';
/**
 A batch of machineBulkUpsert: the nodes and how their slugs are generated.
 */
export interface MachineBulkUpsertInput {
  /** The nodes, at least one; at most SPARE_PARTS_BULK_MAX_NODES (500 by default) per batch, with at most SPARE_PARTS_BULK_MAX_PARTS (10,000 by default) parts and SPARE_PARTS_BULK_MAX_KEYS (5,000 by default) keys across them (each node's own key and its sources). Each node's key names it at most once in the batch. A parent must exist already or be another node of the batch, in any order. */
  nodes: MachineNodeUpsertInput[];
  /** How slugs are generated from names, for every node of the batch, as on machineCreate and machineUpsert: false or left out keeps the legacy algorithm ("Pump (A)" gives "pump-(a)"), true uses the product algorithm ("pump-a"). */
  useStandardSlugs?: boolean;
}
