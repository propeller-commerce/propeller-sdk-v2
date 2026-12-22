import { AttributeBulkCreateInput } from './AttributeBulkCreateInput';
import { OrderType } from '../enum/OrderType';
/**
 Input object for TenderUpdateInput
 */
export interface TenderUpdateInput {
  /** Status of this tender */
  status?: string;
  /** User's reference for this tender */
  reference?: string;
  /** User's remarks for this tender */
  remarks?: string;
  /** The email address to send the confirmation to */
  email?: string;
  /** The type for the tender.  One of: [dropshipment, purchase, quotation, stock] */
  type?: OrderType;
  /** Valid until date (Display Only!) */
  validUntil?: string;
  /** Tender/order origin */
  source?: string;
  /** Order-level attribute values for this tender, merged into the set captured at tender start.

    Additive: attributes you do not mention are always kept. An entry whose description is already stored overwrites its value; a new description is appended. To remove a single attribute, send it with a null value. An omitted array changes nothing; an EMPTY array removes every order-level attribute in one call.

    Either identifier addresses the same attribute: an entry sent with attributeDescriptionName is resolved to its description before it is stored, so it updates or removes the entry a previous attributeDescriptionId write created, and vice versa. Both identifiers come back on every read regardless of which one you sent.

    Caveat: resolving the identifier you did not send is best-effort, and is briefly unavailable during an attribute-description outage. The write still succeeds, but such an entry is stored carrying only the identifier you sent; until a later write resolves it, a differently-addressed write cannot reach it and removals for it are not synced when the order is processed. An empty array carries no identifiers and is therefore always safe to clear with. */
  attributes?: AttributeBulkCreateInput[];
}