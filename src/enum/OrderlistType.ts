/**
 * @enum OrderlistType
 Type enumeration for Orderlist classification
 */
export enum OrderlistType {
  POSITIVE = "POSITIVE",
  NEGATIVE = "NEGATIVE",
  /** Grants assigned users/companies access to products marked exclusive, WITHOUT limiting them to those products. Unlike POSITIVE, this list only adds: the rest of the catalogue stays visible. Products marked exclusive are hidden from everyone who has not been granted them, so this list is what makes them reachable. Used for customer-specific ranges (e.g., contract-only articles, private label lines). */
  EXCLUSIVE = "EXCLUSIVE",
}