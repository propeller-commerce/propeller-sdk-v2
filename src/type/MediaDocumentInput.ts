import { SourceInput } from './SourceInput';
import { MediaLocalizedStringInput } from './MediaLocalizedStringInput';
import { MediaLocalizedStringArrayInput } from './MediaLocalizedStringArrayInput';
import { UploadFileInput } from './UploadFileInput';
/**
 Input object for MediaDocumentInput
 */
export interface MediaDocumentInput {
  /** Unique product identifier that the media item relates to */
  productId?: string | number;
  /** Unique cluster identifier that the media item relates to */
  clusterId?: string | number;
  /** Unique category identifier that the media item relates to */
  categoryId?: string | number;
  /** Unique machine identifier that the media item relates to */
  sparePartsMachineId?: string | number;
  /** Media item alt description that briefly explains its contents. */
  alt: MediaLocalizedStringInput[];
  /** Media item short description. */
  description: MediaLocalizedStringInput[];
  /** Media item tags. */
  tags: MediaLocalizedStringArrayInput[];
  /** Media item display priority [Lower value has higher priority] -  default: 1000 */
  priority?: number;
  /** Upload File input reference */
  uploadDocuments: UploadFileInput[];
  /** The record's key: the system it comes from, given together with sourceId. An existing record of this type with this key is updated instead of a new one being created, as this type's update mutation updates it: the files of the given languages are added or replaced, and the fields given here are applied, so productId, clusterId, categoryId or sparePartsMachineId move the record. A key that names a media record of another type is refused. A record holds one key per source system. At most 32 characters. */
  source?: string;
  /** The record's id in the source system, given together with source. Letter case is ignored when keys are compared. At most 128 characters. */
  sourceId?: string;
  /** More keys for the record, one per source system (name), never used to find it. On the record an existing key finds, each sets that system's key: an id the record holds there is replaced, a new system is added, and systems not listed keep their keys. Each system at most once, the key's own source included; letter case is ignored. A key must not name another media record of the tenant. Source at most 32 and id at most 128 characters. */
  sources?: SourceInput[];
}