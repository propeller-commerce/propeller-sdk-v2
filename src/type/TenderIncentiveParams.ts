import { YesNo } from '../enum/YesNo';
/**
 The parameters an applied incentive ran with.
 */
export interface TenderIncentiveParams {
  /** Quantity the incentive used, for example the number of bonus items. */
  quantity?: number;
  /** Price the incentive used, for example the price of a bonus item or the shipping or transaction costs it set. */
  price?: number;
  /** Identifier of the product the incentive used, for example the bonus product. */
  productId?: number;
  /** Discount the incentive gave, as an amount or a percentage depending on discountType. */
  discount?: number;
  /** How discount is applied: FLAT_FEE (an amount) or PERCENTAGE. */
  discountType?: string;
  /** Value points the incentive used. */
  valuePoints?: number;
  /** Whether the incentive is given once per complete set its condition counts (Y) or once per order (N). */
  repeat?: YesNo;
  /** Action code the rule requires, when it is an action-code rule. */
  actionCode?: string;
}
