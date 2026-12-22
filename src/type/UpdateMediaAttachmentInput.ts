import { SourceUpsertInput } from './SourceUpsertInput';
import { UploadFileInput } from './UploadFileInput';
import { MediaLocalizedStringInput } from './MediaLocalizedStringInput';
import { MediaLocalizedStringArrayInput } from './MediaLocalizedStringArrayInput';
/**
 Input object for UpdateMediaAttachmentInput
 */
export interface UpdateMediaAttachmentInput {
  /** Media item alt description that briefly explains its contents. */
  alt?: MediaLocalizedStringInput[];
  /** Media item short description. */
  description?: MediaLocalizedStringInput[];
  /** Media item tags. */
  tags?: MediaLocalizedStringArrayInput[];
  /** Media item display priority [Lower value has higher priority] -  default: 1000 */
  priority?: number;
  /** Changes to the shared machine document's keys, one entry per source system (name): an id sets that system's key, replacing the id the document holds there; an id that is null or left out removes the document's key of that system. Systems not listed keep their keys, and leaving sources out or sending an empty list changes none. Each system at most once; letter case is ignored. A new key must not name another media record of the tenant. Only for a shared machine document, and only with the product.OWNER or product.EDITOR role. Source at most 32 and id at most 128 characters. */
  sources?: SourceUpsertInput[];
  /** Files for the shared machine document, found by its id, so a document without a key can get new files too. Each file replaces the document's file of its language, which gets a new URL while the old file is deleted, or adds a language the document has no file in yet. Languages not given keep their files. Leaving it out or sending an empty list changes no file. alt, description and tags given with it replace the stored ones as a whole, as in any update. Only for a shared machine document, and only with the product.OWNER or product.EDITOR role. */
  uploadAttachment?: UploadFileInput[];
}