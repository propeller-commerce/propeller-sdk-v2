import { ExternalReferenceInput } from './ExternalReferenceInput';
/**
 Input object for SearchSparePartsMachineInput
 */
export interface SearchSparePartsMachineInput {
  /** List of machine ids */
  ids?: string[];
  /**
   * List of external source references
   * @deprecated Use source and sourceIds instead
   */
  externalReferences?: ExternalReferenceInput[];
  /** Page number */
  page?: number;
  /** Number of items per page */
  offset?: number;
  /** External system of sourceIds. Must be given together with sourceIds. Maximum length is 32 characters; leading and trailing whitespace is removed. */
  source?: string;
  /** Machines to return, by their identifiers in the external system named by source, at any level of their trees. Each matches any of a machine's keys, ignoring letter case. At most 200, each 1 to 128 characters after trimming; an empty list gives an empty page. Must be given together with source; cannot be combined with ids, externalReferences, parentId or term. */
  sourceIds?: string[];
  /** Lists the direct children of this machine instead of top-level machines.

Pages through one level of the tree in sibling order; itemsFound is the number of children. A machine id that does not exist (or belongs to another tenant) gives an empty page. Use it to read a tree level by level, together with childCount. Cannot be combined with ids, externalReferences or sourceIds. */
  parentId?: string;
  /** Finds machines whose name, in any language, or the id of any of whose keys (a sourceId, in any system) contains this text.

Case-insensitive, and matched literally: % and _ have no special meaning. Searches machines at every level of the tree, not only top-level ones; with parentId, only that machine's direct children. Results come in creation order, or in sibling order with parentId. Between 1 and 255 characters after trimming. Cannot be combined with ids, externalReferences or sourceIds. */
  term?: string;
}