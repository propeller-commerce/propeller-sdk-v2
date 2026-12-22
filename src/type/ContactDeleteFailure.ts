import { ContactDeleteFailureReason } from '../enum/ContactDeleteFailureReason';
/**
 Object class for ContactDeleteFailure
 */
export interface ContactDeleteFailure {
  /** The key from the request that was not deleted, exactly as it was sent. */
  key: string;
  /** Numeric id of the contact, when it could be established. Null for a key that resolved to no contact and was not itself an id. */
  contactId?: number;
  /** Why it was not deleted. */
  reason: ContactDeleteFailureReason;
}
