import { TenderDroppedAttribute } from './TenderDroppedAttribute';
/**
 Object class for TenderProcessResponse
 */
export interface TenderProcessResponse {
  /** orderId field */
  orderId: number;
  /** Attributes that were discarded instead of written onto the order, because their attribute description could not be resolved for the class they were carried on.

An admin deleting an attribute description must never block a checkout, so a reference that no longer resolves is dropped rather than raised as an error. The same outcome also covers a misspelled attributeDescriptionName or an id that never existed, so anything listed here that you did not expect to disappear is worth checking as a client-side identifier bug.

Empty on every tender where nothing was dropped. */
  droppedAttributes?: TenderDroppedAttribute[];
}