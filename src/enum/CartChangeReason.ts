/**
 * @enum CartChangeReason
 Enumeration for CartChangeReason values
 */
export enum CartChangeReason {
  /** The line costs something different from what was shown */
  PRICE = "PRICE",
  /** The line is for a different number of units from the one that was shown */
  QUANTITY = "QUANTITY",
  /** The line is for a different product from the one that was shown */
  PRODUCT = "PRODUCT",
  /** The line is taxed at a different code from the one that was shown */
  TAX_CODE = "TAX_CODE",
  /** The line could be ordered when it was shown, and cannot now */
  NO_LONGER_ORDERABLE = "NO_LONGER_ORDERABLE",
  /** The line could not be ordered when it was shown, and can now */
  NOW_ORDERABLE = "NOW_ORDERABLE",
  /** A line that was shown is not in the recalculated cart at all */
  MISSING = "MISSING",
  /** The recalculated cart contains a line that was never shown */
  ADDED = "ADDED",
  /** The incentive bonus items differ from those that were shown */
  BONUS_ITEMS = "BONUS_ITEMS",
  /** An order-level figure differs: the total, the postage price or the payment price */
  TOTAL = "TOTAL",
  /** There is no USABLE record of what the customer was last shown, so nothing could be compared: either nothing was cached for this cart, or what was cached could not say what a line cost. The cart returned is a fresh calculation and the whole of it needs reviewing before it is confirmed. Carries no `itemId`, `was` or `now` — there is no previous value to report, which is the situation itself. */
  NOT_SHOWN = "NOT_SHOWN",
}
