import { Company } from './Company';
import { Customer } from './Customer';
import { MachineVisibility } from '../enum/MachineVisibility';
import { Source } from './Source';
import { SparePart } from './SparePart';
import { SparePartsMachineMedia } from './SparePartsMachineMedia';
import { SparePartsResponse } from './SparePartsResponse';
import { LocalizedString } from './LocalizedString';
/**
 Object class for SparePartsMachine
 */
export interface SparePartsMachine {
  /** The unique identifier for this Machine */
  id: string | number;
  /** parts field */
  parts?: SparePart[];
  /** media field */
  media?: SparePartsMachineMedia;
  /** sparePartProducts field */
  sparePartProducts?: SparePartsResponse;
  /** List of localized names for this Machine */
  name: LocalizedString[];
  /** description field */
  description?: LocalizedString[];
  /** slug field */
  slug?: LocalizedString[];
  /** machines field */
  machines?: SparePartsMachine[];
  /** Unique identifier of the machine this machine is nested in.

Null for a top-level machine. Use parent to read that machine, or ancestors for every machine above this one. */
  parentId?: string | number;
  /** Position of this machine among its siblings: machines with the same parent, or the top-level machines.

Siblings are returned in ascending sortOrder; machines with the same value keep their creation order. A machine created without sortOrder is placed after its last sibling. */
  sortOrder: number;
  /** Unique identifier of this machine's top-level machine.

Equal to id for a top-level machine. Every machine in one tree carries the same rootId, and it never changes: a machine only moves within its own top-level machine. */
  rootId: string | number;
  /** The machine this machine is nested in.

Null for a top-level machine. Its own child machines load on demand, one level at a time. */
  parent?: SparePartsMachine;
  /** Every machine above this one, top-level machine first and the direct parent last.

Empty for a top-level machine. Use it to show the path to a machine, for example one found with machines(input: { term }). Null only when the ancestors could not be read (the error says why); the machine itself is still returned, except for SPARE_PARTS_QUERY_TOO_LARGE_ERROR, which refuses the whole request. */
  ancestors?: SparePartsMachine[];
  /** Every key of this machine in external systems, for example its ERP number and its number in a drawing system: name is the system, id the machine's identifier there.

At most one key per system. Any of them finds the machine: machine(source, sourceId), machines(input: { source, sourceIds }), and the source and sourceId arguments of the mutations. Keys are set with machineCreate and machineUpsert (source and sourceId, and sources), and set, replaced or removed by system with machineUpdate (sources). */
  sources: Source[];
  /** How many child machines this machine has.

Lets a client show whether a machine can be expanded before reading its children with machines(input: { parentId }). Null only when the count could not be read (the error says why); the machine itself is still returned. */
  childCount?: number;
  /** Who this machine is meant for: its top-level machine's visibility.

Stored on the top-level machine only, so every machine of a tree answers the same value. Set with machineCreate, machineUpsert, machineUpdate or machineBulkUpsert on the top-level machine; a new machine is PUBLIC unless one is given. */
  visibility: MachineVisibility;
  /** Companies (B2B) assigned to this machine's top-level machine, in companyId order. Null with FORBIDDEN for a caller without user viewer roles; null when spare-parts withheld the assignments.

AUTH: Role=[user.OWNER,user.EDITOR,user.VIEWER] */
  companies?: Company[];
  /** Customers (B2C) assigned to this machine's top-level machine, in customerId order. Null with FORBIDDEN for a caller without user viewer roles; null when spare-parts withheld the assignments.

AUTH: Role=[user.OWNER,user.EDITOR,user.VIEWER] */
  customers?: Customer[];
}