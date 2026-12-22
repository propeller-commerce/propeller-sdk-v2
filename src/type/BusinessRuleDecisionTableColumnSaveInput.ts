/**
 An input or output column of a saved decision table
 */
export interface BusinessRuleDecisionTableColumnSaveInput {
  /** The column's id. Send the existing id to keep a column. Omitted, an id is generated, but a row can then not reference the column, so give a new column an id of your choice (unique within the table) whenever rows have cells for it. */
  id?: string | number;
  /** The name for the input or output column */
  name: string;
  /** The field of the column. For an input column, the full path from the root of the rule's input payload; for an output column, the field the rule outputs, dot notation allowed. */
  field: string;
}
