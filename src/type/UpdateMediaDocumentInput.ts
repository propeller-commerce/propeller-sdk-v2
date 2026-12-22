import { SourceUpsertInput } from './SourceUpsertInput';
import { MediaLocalizedStringInput } from './MediaLocalizedStringInput';
import { MediaLocalizedStringArrayInput } from './MediaLocalizedStringArrayInput';
import { UploadFileInput } from './UploadFileInput';
/**
 Input object for UpdateMediaDocumentInput
 */
export interface UpdateMediaDocumentInput {
  /** Unique product identifier that the media item relates to */
  productId?: string | number;
  /** Unique cluster identifier that the media item relates to */
  clusterId?: string | number;
  /** Unique category identifier that the media item relates to */
  categoryId?: string | number;
  /** Unique machine identifier that the media item relates to */
  sparePartsMachineId?: string | number;
  /** Media item alt description that briefly explains its contents. */
  alt?: MediaLocalizedStringInput[];
  /** Media item short description. */
  description?: MediaLocalizedStringInput[];
  /** Media item tags. */
  tags?: MediaLocalizedStringArrayInput[];
  /** Media item display priority [Lower value has higher priority] -  default: 1000 */
  priority?: number;
  /** MediaDocument unique identified */
  mediaId: string;
  /** Upload File input reference */
  uploadDocument?: UploadFileInput[];
  /** Changes to the record's keys, one entry per source system (name): an id sets that system's key, replacing the id the record holds there; an id that is null or left out removes the record's key of that system. Systems not listed keep their keys, and leaving sources out or sending an empty list changes none. Each system at most once; letter case is ignored. A new key must not name another media record of the tenant. Source at most 32 and id at most 128 characters. */
  sources?: SourceUpsertInput[];
}