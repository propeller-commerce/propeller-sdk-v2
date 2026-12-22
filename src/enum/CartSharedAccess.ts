/**
 * @enum CartSharedAccess
 Controls whether other contacts of the same company can access a cart, and what they are allowed to do with it
 */
export enum CartSharedAccess {
  /** Owner-private. Not accessible to other contacts of the same company (default) */
  NO = "NO",
  /** Other contacts of the same company can read the cart, but not modify it */
  VIEWABLE = "VIEWABLE",
  /** Other contacts of the same company can read and edit the cart contents, but cannot delete it, convert it to an order, change its shared access level, or reassign its owner */
  EDITABLE = "EDITABLE",
  /** Other contacts of the same company can do anything the owner can, including delete, convert to an order, and change the shared access level */
  OWNABLE = "OWNABLE",
}
