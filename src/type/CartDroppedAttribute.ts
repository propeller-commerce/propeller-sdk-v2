/**
 An attribute that was discarded during cart processing because its attribute description could not be resolved.
 */
export interface CartDroppedAttribute {
  /** Where the attribute was carried: "order" or "item". */
  level: string;
  /** UUID of the item that carried it, for item level. */
  uuid?: string;
  /** The id it was keyed on, when it was keyed by id. */
  attributeDescriptionId?: string;
  /** The name it was keyed on, when it was keyed by name. */
  attributeDescriptionName?: string;
  /** Why it was dropped. Currently always DESCRIPTION_NOT_FOUND. */
  reason: string;
  /** True when an incentive rule for this order's channel conditions on this attribute name AND incentives were applied to the order — so a discount may rest on an attribute that is not being written.

Deliberately not a claim that a specific incentive matched on it: applied incentives carry no reference to the rule that produced them, so the precise link cannot be made at write time. This says the combination is present and worth looking at.

order-helper already computed this, but no client could read it until it was added to this type — the mutation document cart sends selects an explicit field list, so the flag was computed and discarded. */
  referencedByIncentiveRule: boolean;
}
