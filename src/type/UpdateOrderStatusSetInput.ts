/**
 Input object for UpdateOrderStatusSetInput
 */
export interface UpdateOrderStatusSetInput {
  /** The order status set name */
  name?: string;
  /** The order status set description */
  description?: string;
  /** The ids of the order statuses that will be added to the set */
  orderStatusIds?: number[];
  /** Priority value for ordering status sets.

    Lower numbers indicate higher priority. Used to determine the order of status sets in listings and grouped displays. Must be a non-negative integer. */
  priority?: number;
}