import { AddressDeleteFailureReason } from '../enum/AddressDeleteFailureReason';
/**
 Object class for AddressDeleteFailure
 */
export interface AddressDeleteFailure {
  /** The address id from the request that was not deleted. */
  addressId: number;
  /** Why it was not deleted. */
  reason: AddressDeleteFailureReason;
}
