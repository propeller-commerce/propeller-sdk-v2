/**
 The outcome of one node of machineBulkUpsert.
 */
export interface MachineBulkUpsertResult {
  /** The node's source, as sent with surrounding whitespace removed. */
  source: string;
  /** The node's sourceId, as sent with surrounding whitespace removed. */
  sourceId: string;
  /** The machine's id: the one it had, or the one it was created with. */
  id: string | number;
  /** "create" when the node created a machine, "update" when it changed an existing one. */
  action: string;
}
