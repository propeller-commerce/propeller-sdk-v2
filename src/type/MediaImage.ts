import { Source } from './Source';
import { LocalizedString } from './LocalizedString';
import { LocalizedStringArray } from './LocalizedStringArray';
import { LocalizedImage } from './LocalizedImage';
import { ImageVariant } from './ImageVariant';
/**
 Object class for MediaImage
 */
export interface MediaImage {
  /** Media global unique identifier */
  id: string | number;
  /** Unique product identifier that the media relates to */
  productId?: string | number;
  /** Unique cluster identifier that the media relates to */
  clusterId?: string | number;
  /** Unique category identifier that the media relates to */
  categoryId?: string | number;
  /** Unique sparePartsMachine identifier that the media relates to */
  sparePartsMachineId?: string | number;
  /** Media alt description that briefly explains the contents of the document. */
  alt: LocalizedString[];
  /** Media short description. */
  description: LocalizedString[];
  /** Media tags. */
  tags: LocalizedStringArray[];
  /** Media type */
  type?: string;
  /** The date and time (ISO 8601 format) when the media was created. */
  createdAt?: string;
  /** The date and time (ISO 8601 format) when the media was last modified. */
  lastModifiedAt?: string;
  /** Media display priority [Lower value has higher priority] -  default: 1000 */
  priority?: number;
  /** List of image objects */
  images?: LocalizedImage[];
  /** List of image variant objects */
  imageVariants?: ImageVariant[];
  /** The image's keys in other systems: each a source system (name) and the image's id there, the keys the REST bulk endpoints stored included. */
  sources: Source[];
}