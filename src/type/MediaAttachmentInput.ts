import { SourceInput } from './SourceInput';
import { MediaLocalizedStringInput } from './MediaLocalizedStringInput';
import { MediaLocalizedStringArrayInput } from './MediaLocalizedStringArrayInput';
import { UploadFileInput } from './UploadFileInput';
/**
 Input object for MediaAttachmentInput
 */
export interface MediaAttachmentInput {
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
  uploadAttachments: UploadFileInput[];
  /** Unique order identifier that the attachment relates to. [Cannot use it together with sparePartsMachineId] */
  orderId?: number;
  /** Unique company identifier that the attachment relates to. [Cannot use it together with customerId] */
  companyId?: number;
  /** Unique customer identifier that the attachment relates to. [Cannot use it together with companyId] */
  customerId?: number;
  /** The machine document's key: the system it comes from, given together with sourceId. An existing machine document with this key is updated instead of a new one being created, per language: the files of the given languages are added or replaced, and so are their alt, description and tags (a null value removes that language's text), while the other languages keep their files and texts. A priority given replaces the stored one. The same key sent with another sparePartsMachineId is refused, as a key never moves a document to another machine. A document holds one key per source system. Only for a machine document. At most 32 characters. */
  source?: string;
  /** The document's id in the source system, given together with source. Letter case is ignored when keys are compared. At most 128 characters. */
  sourceId?: string;
  /** More keys for the machine document, one per source system (name), never used to find it. On the document an existing key finds, each sets that system's key: an id the document holds there is replaced, a new system is added, and systems not listed keep their keys. Each system at most once, the key's own source included; letter case is ignored. A key must not name another media record of the tenant. Source at most 32 and id at most 128 characters. */
  sources?: SourceInput[];
}