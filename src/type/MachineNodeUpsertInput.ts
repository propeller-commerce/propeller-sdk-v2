import { CreateSparePartInput } from './CreateSparePartInput';
import { LocalizedStringInput } from './LocalizedStringInput';
import { MachineVisibility } from '../enum/MachineVisibility';
import { SourceInput } from './SourceInput';
/**
 One node of machineBulkUpsert: a machine, identified by its key, with its parent and its contents.
 */
export interface MachineNodeUpsertInput {
  /** External system of the node's own key, together with sourceId; at most 32 characters, surrounding whitespace removed. The key identifies the node: when any machine of the tenant holds it (as any of its keys, ignoring letter case), the node updates that machine; otherwise a machine is created with it as its key. */
  source: string;
  /** The node's identifier in that system, together with source; at most 64 characters, surrounding whitespace removed. */
  sourceId: string;
  /** More keys of the node, for example its number in a drawing system: name is the system, id the identifier there. At most one key per system, the own key's system included, ignoring letter case. A new node stores them; on an existing node each system listed gets this id, replacing the one the machine holds there, and systems not listed keep their keys, as machineUpsert does. A key here never identifies a node. A key another machine holds fails the batch. */
  sources?: SourceInput[];
  /** Unique identifier of the parent machine. Give either parentId, or parentSource and parentSourceId together, not both. The parent: parentId (a stored machine), or parentSource and parentSourceId (another node of the batch, or a stored machine). With neither, a new node is a top-level machine, and an existing node must be one: a row without a parent for a sub-machine fails the batch (SPARE_PARTS_MACHINE_PROMOTION_NOT_ALLOWED_ERROR), so a missing value never turns a sub-machine into a top-level machine. An existing node moves to another parent only within its own top-level machine. */
  parentId?: string | number;
  /** External system of the parent machine's key. Must be given together with parentSourceId, and not together with parentId. Maximum length is 32 characters; leading and trailing whitespace is removed. */
  parentSource?: string;
  /** The parent machine's identifier in that external system. Must be given together with parentSource, and not together with parentId. Maximum length is 128 characters, as stored keys may be that long; leading and trailing whitespace is removed. */
  parentSourceId?: string;
  /** Position among the node's siblings, for example the ERP's sequence number; between 0 and 1000000000. Without it a new node goes after its last sibling, in payload order, and an existing one keeps its place (a moved one goes after its new parent's last child). */
  sortOrder?: number;
  /** Who the node's top-level machine, and every machine below it, is meant for. Top-level nodes only: a visibility on a node with a parent fails the batch (SPARE_PARTS_MACHINE_NOT_TOP_LEVEL_ERROR). Without it, a new node is PUBLIC and an existing one keeps its visibility. */
  visibility?: MachineVisibility;
  /** Names, one entry per language, each at most 255 characters. On an existing node they merge per language: a language sent replaces the stored one, the others are kept. At least one entry. A machine that is created (by machineCreate, as a nested machine, or by an upsert or a bulk node that names no stored machine) also needs at least one entry whose value is not blank. On an existing machine the entries merge per language with the stored names, and the result must still hold at least one value that is not blank. Otherwise the request fails and nothing is written. On an existing machine an entry whose value is null is accepted while another language keeps a name: it removes that language's slug. */
  name: LocalizedStringInput[];
  /** Descriptions, one entry per language; on an existing node they merge per language. */
  description?: LocalizedStringInput[];
  /** Slugs, one entry per language, stored exactly as sent, with the same rules as machineCreate and machineUpsert: lowercase letters, digits and single hyphens ("pump-a"), or a legacy slug ("pump-(a)"). Every named language without one gets a slug generated (see useStandardSlugs on the batch); an existing node keeps the slugs machineUpsert would keep. */
  slug?: LocalizedStringInput[];
  /** The node's parts. Omitted: the stored parts stay. []: every part is removed. A list replaces them: stored parts it no longer names are deleted, a sku listed twice stays two parts with their own quantities, entries keep the ids of the stored parts they match per sku in order, and the list order becomes the part order unless an entry carries sortOrder. */
  parts?: CreateSparePartInput[];
}
