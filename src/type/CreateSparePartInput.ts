import { LocalizedStringInput } from './LocalizedStringInput';
/**
 Input object for CreateSparePartInput
 */
export interface CreateSparePartInput {
  /** Spare PartsMachine name */
  name?: LocalizedStringInput[];
  /** Quantity of spare parts */
  quantity: number;
  /** Spare part SKU */
  sku: string;
  /** Position of this part among the parts of its machine.

Stored as given, also when an existing part is updated. Without it, a new part is placed after the machine's last part, in payload order, and an existing one keeps its place. Between 0 and 1000000000. */
  sortOrder?: number;
}