import { MachineVisibility } from '../enum/MachineVisibility';
import { SourceInput } from './SourceInput';
import { ExternalReferenceInput } from './ExternalReferenceInput';
import { LocalizedStringInput } from './LocalizedStringInput';
import { CreateSparePartsMachineInput } from './CreateSparePartsMachineInput';
import { CreateSparePartInput } from './CreateSparePartInput';
/**
 Input object for UpsertSparePartsMachineInput
 */
export interface UpsertSparePartsMachineInput {
  /**
   * External reference for the machine
   * @deprecated Use source and sourceId instead
   */
  externalReference?: ExternalReferenceInput;
  /** Spare PartsMachine name */
  name: LocalizedStringInput[];
  /** Machine description */
  description?: LocalizedStringInput[];
  /** Nested SubMachines input */
  machines?: CreateSparePartsMachineInput[];
  /** Spare parts for this machine */
  parts?: CreateSparePartInput[];
  /** Machine slug */
  slug?: LocalizedStringInput[];
  /** External system of the machine's key. Must be given together with sourceId, and not together with externalReference. Maximum length is 32 characters; leading and trailing whitespace is removed.

The machine's own key: machineUpsert finds an existing machine by it, and it is stored as one of the machine's keys. Every machine of a machineUpsert payload needs one: source and sourceId, or the deprecated externalReference. machineCreate accepts a machine without one, at any level; such a machine answers an empty sources list (unless sources names keys) and is read, updated, moved, assigned and deleted by id. */
  source?: string;
  /** The machine's identifier in that external system. Must be given together with source, and not together with externalReference. Maximum length is 64 characters; leading and trailing whitespace is removed. */
  sourceId?: string;
  /** More keys of this machine to store, for example its number in a drawing system: name is the external system (at most 32 characters), id the machine's identifier there (at most 64); surrounding whitespace is removed.

A machine holds at most one key per system: each system at most once per machine, its own key's (source) included, ignoring letter case. A key here never selects a machine. On machineUpsert of an existing machine, each system listed gets this id, replacing the one the machine holds there; systems not listed keep their keys (machineUpdate removes one). A key another machine of this tenant holds fails the whole request with SPARE_PARTS_EXTERNAL_REFERENCE_KEY_ALREADY_EXISTS_ERROR, and nothing is written. The keys of one payload, its machines' own keys included, must differ from one another ignoring letter case. At most 200 per machine in one request. */
  sources?: SourceInput[];
  /** Position of this machine among its siblings (machines with the same parent, or the top-level machines).

Stored as given, also when an existing machine is updated. Without it, a new machine is placed after its last sibling, in payload order, and an existing one keeps its place. Between 0 and 1000000000. */
  sortOrder?: number;
  /** Who this top-level machine, and every machine below it, is meant for.

Top-level machines only: a sub-machine follows its top-level machine, and a visibility on one (a machine with a parent, or a nested machine) fails the request with SPARE_PARTS_MACHINE_NOT_TOP_LEVEL_ERROR. Without it, a new machine is PUBLIC and an existing one keeps its visibility. */
  visibility?: MachineVisibility;
  /** Chooses how slugs are generated from the name, for each language that has a name but no supplied slug. Optional; defaults to false.

- false or omitted (legacy, how slugs have always been generated): the name is transliterated to ASCII, lowercased and its whitespace turned into hyphens, but punctuation such as parentheses, dots, underscores and exclamation marks is kept. "Pump (A)" generates "pump-(a)".
- true (standard, the same algorithm as product slugs): every character that is not a letter, digit or whitespace is removed as well, so the result contains only lowercase letters, digits and single hyphens. "Pump (A)" generates "pump-a", "Größe 2" generates "grosse-2".

In both modes a generated slug is at most 255 characters, and a name that generates nothing (such as "!!!" in standard mode) leaves that language without a slug. A slug supplied in the slug field always wins over generation, in both modes.

Slugs are not unique: machines whose names generate the same slug all get that same slug, without a suffix. Keeping slugs unique is the caller's responsibility.

On machineUpsert of an existing machine, a supplied slug replaces the stored one, the stored slugs of languages that are not in the payload's name are kept, and a name sent with a null value removes its language's slug unless one is supplied. For each language in the payload's name that has no supplied slug:
- true: the slug is regenerated with the standard algorithm, even if the name did not change, so a custom slug is overwritten unless it is sent again in the slug field.
- false or omitted: the stored slug is kept, unchanged, when the name is unchanged or when the old and the new name generate the same slug in either algorithm (for example "Pump (A)" renamed to "Pump (a)"); otherwise it is regenerated with the legacy algorithm (for example "ABC-1000" renamed to "ABC-100" gets "abc-100").

Only the value on the top-level input is read. Nested machines are generated with the top-level choice. Setting true on a nested machine fails the request with BAD_USER_INPUT; false on a nested machine is ignored. */
  useStandardSlugs?: boolean;
  /** Unique identifier of the parent machine. Give either parentId, or parentSource and parentSourceId together, not both.

Top-level input only: setting it on a nested machine fails the request. machineCreate: the machine (with its nested machines) is created under this parent, after its last child unless sortOrder is given; without a parent it is created top-level. machineUpsert: a new machine is created under it; an existing one keeps its parent when none is given, and is moved under this parent otherwise, with the rules and errors of machineMove. */
  parentId?: string | number;
  /** External system of the parent machine's key. Must be given together with parentSourceId, and not together with parentId. Maximum length is 32 characters; leading and trailing whitespace is removed. Top-level input only. */
  parentSource?: string;
  /** The parent machine's identifier in that external system. Must be given together with parentSource, and not together with parentId. Maximum length is 128 characters, as stored keys may be that long; leading and trailing whitespace is removed. Top-level input only. */
  parentSourceId?: string;
}