import { TenderIncentiveParams } from './TenderIncentiveParams';
/**
 An incentive rule that applies to the tender.

  Recorded the last time incentives were applied (tenderApplyIncentives, or the order the tender was started from) and kept until they are applied again, like the item discounts it gave. Stored on the order when the tender is processed.
 */
export interface TenderIncentive {
  /** Identifier of the incentive business rule that applied. A rule whose decision table matched more than one row can appear more than once. */
  businessRuleId?: string;
  /** Name of the incentive, as configured in the rule. */
  name?: string;
  /** What the incentive did, for example GIVE_DISCOUNT_TO_ORDER_ITEM or ADD_PRODUCT_TO_BONUS_ITEMS. */
  action: string;
  /** UUIDs of the tender lines the rule's conditions matched. Null when the rule has no item conditions, so the whole tender qualified; an empty list when its item conditions matched no lines. */
  affectedOrderItemUuids?: string[];
  /** The parameters the incentive ran with. */
  params: TenderIncentiveParams;
}
