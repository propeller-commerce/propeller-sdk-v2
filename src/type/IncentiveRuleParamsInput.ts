import { IncentiveDiscountType } from '../enum/IncentiveDiscountType';
import { YesNo } from '../enum/YesNo';
/**
 The parameters of an incentive action, as in incentiveRuleSetAction
 */
export interface IncentiveRuleParamsInput {
  /** productId input field */
  productId?: number;
  /** price input field */
  price?: number;
  /** quantity input field */
  quantity?: number;
  /** discount input field */
  discount?: number;
  /** discountType input field */
  discountType?: IncentiveDiscountType;
  /** valuePoints input field */
  valuePoints?: number;
  /** repeat input field */
  repeat?: YesNo;
  /** The action code that was applied by this rule. Should match the order.actionCode field in the inputs. At most 45 characters */
  actionCode?: string;
}
