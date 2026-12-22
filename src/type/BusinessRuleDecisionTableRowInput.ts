import { BusinessRuleDecisionTableCellInput } from './BusinessRuleDecisionTableCellInput';
/**
 A row of a saved decision table, with one cell for every input and every output column
 */
export interface BusinessRuleDecisionTableRowInput {
  /** The row's id. Send the existing id to keep it; omitted, an id is generated */
  id?: string | number;
  /** Exactly one cell for every input column */
  inputs: BusinessRuleDecisionTableCellInput[];
  /** Exactly one cell for every output column */
  outputs: BusinessRuleDecisionTableCellInput[];
}
