import { CreateSparePartInput } from './CreateSparePartInput';
/**
 The parts to add to one machine.
 */
export interface MachineAddPartsInput {
  /** The parts to add, at least one and at most 1000, each sku at most once. A sku the machine does not hold becomes a new part, after the machine's last part unless it carries sortOrder. A sku it holds is updated: the quantity is set to the one given (nothing is added up), the name merges per language, and the part keeps its id, and its place unless sortOrder is given. When the machine holds that sku more than once, every part with it is updated. */
  parts: CreateSparePartInput[];
}
