import { CreateSparePartInput } from './CreateSparePartInput';
import { LocalizedStringInput } from './LocalizedStringInput';
import { MachineVisibility } from '../enum/MachineVisibility';
import { SourceUpsertInput } from './SourceUpsertInput';
/**
 Fields to change on one machine. Every field is optional; an omitted field keeps its stored value.

name, description and slug merge per language: a language in the payload replaces the stored value of that language, the other languages are kept. useStandardSlugs works as on machineUpsert.

sources: changes the machine's keys by source, see the field.

parts: omitted keeps the stored parts; [] removes them all; a list replaces them. Stored parts the list no longer names are deleted. A sku listed twice stays two parts, each with its own quantity (nothing is added up). Entries are matched to the stored parts per sku, in order: the first entry with a sku keeps the id of the first stored part with that sku, the second the second, and so on; extra entries become new parts. A matched part's name merges per language. The list order becomes the part order, unless an entry carries sortOrder.
 */
export interface UpdateSparePartsMachineInput {
  /** Localized names for the machine.

Collection of translated machine names in multiple languages. Each entry must have unique language codes within the array, and each value is limited to 255 characters.

At least one entry. A machine that is created (by machineCreate, as a nested machine, or by an upsert or a bulk node that names no stored machine) also needs at least one entry whose value is not blank. On an existing machine the entries merge per language with the stored names, and the result must still hold at least one value that is not blank. Otherwise the request fails and nothing is written. On an existing machine an entry whose value is null is accepted while another language keeps a name: it removes that language's slug. */
  name?: LocalizedStringInput[];
  /** Detailed descriptions of the machine.

Comprehensive information about the machine's purpose, specifications, and usage in multiple languages. Each entry must have unique language codes within the array. */
  description?: LocalizedStringInput[];
  /** Spare parts associated with this machine.

Collection of replacement components and parts that are compatible with or required for this machine's operation and maintenance. Each entry must be unique within the array. */
  parts?: CreateSparePartInput[];
  /** Position of this machine among its siblings (machines with the same parent, or the top-level machines).

Stored as given, also when an existing machine is updated. Without it, a new machine is placed after its last sibling, in payload order, and an existing one keeps its place. Between 0 and 1000000000. */
  sortOrder?: number;
  /** Who this top-level machine, and every machine below it, is meant for.

Top-level machines only: a sub-machine follows its top-level machine, and a visibility on one (a machine with a parent, or a nested machine) fails the request with SPARE_PARTS_MACHINE_NOT_TOP_LEVEL_ERROR. Without it, a new machine is PUBLIC and an existing one keeps its visibility. */
  visibility?: MachineVisibility;
  /** URL-friendly identifiers for the machine, one per language.

A supplied slug is stored exactly as sent and always wins over generation, whatever useStandardSlugs says. It must be non-empty and either contain only lowercase letters (a-z), digits and single hyphens, not starting or ending with a hyphen, or be a slug the legacy algorithm generates unchanged, so a legacy slug read from this service can be sent back as it is: "pump-a", "a1" and "pump-(a)" are valid; "Pump (A)", "Pump-A", "pump a" and "" are not, and fail the request with a validation error before anything is written. A slug may be supplied for a language the machine has no name in. An entry whose value is null counts as not supplied. Each entry must have unique language codes within the array, and each value is limited to 255 characters.

Every language with a name but no supplied slug gets one generated from the name, by the algorithm useStandardSlugs selects: legacy by default ("Pump (A)" generates "pump-(a)"), standard when true ("Pump (A)" generates "pump-a"). See useStandardSlugs for which slugs machineUpsert keeps and which it regenerates.

Slugs are not unique: several machines may hold the same slug in the same language, whether it was supplied or generated, and no suffix is ever added to tell them apart. Keeping slugs unique is the caller's responsibility. Looking a machine up by slug and language returns the oldest machine that holds the slug. */
  slug?: LocalizedStringInput[];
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
  /** Changes to the machine's keys in external systems, one entry per source system (name, at most 32 characters): an id (at most 64 characters) sets the machine's key of that system, replacing the id it holds there; an id that is null or left out removes the machine's key of that system, whatever the length of the id it holds. Systems not listed keep their keys, and leaving sources out or sending an empty list changes none. A machine holds at most one key per system, so each system at most once, ignoring letter case; surrounding whitespace is removed. A new id must not name another machine of the tenant: SPARE_PARTS_EXTERNAL_REFERENCE_KEY_ALREADY_EXISTS_ERROR, and nothing is written. Applied in the same transaction as the other fields. */
  sources?: SourceUpsertInput[];
}
