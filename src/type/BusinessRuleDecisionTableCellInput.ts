import { BusinessRuleExpressionGroupInput } from './BusinessRuleExpressionGroupInput';
import { LocalizedStringInput } from './LocalizedStringInput';
/**
 One cell of a saved decision table row. Holds at most one of expression, value, number or localizedValue; a cell with none of them is empty.

An empty input cell matches every order, so every row must still list a cell for every column.
 */
export interface BusinessRuleDecisionTableCellInput {
  /** The id of the column this cell belongs to, as given in the content's inputs or outputs */
  columnId: string | number;
  /** The expressions value for this cell */
  expression?: BusinessRuleExpressionGroupInput;
  /** The string value of the cell, used in output cells. Can contain a string or an expression. Strings need to be wrapped in "" */
  value?: string;
  /** The numeric value for this cell, used in output cells */
  number?: number;
  /** The localized string value of the cell, used in output cells */
  localizedValue?: LocalizedStringInput[];
}
