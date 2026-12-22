import { BusinessRuleExpressionGroupInput } from './BusinessRuleExpressionGroupInput';
import { IncentiveAction } from '../enum/IncentiveAction';
import { IncentiveRuleConditionInput } from './IncentiveRuleConditionInput';
import { IncentiveRuleParamsInput } from './IncentiveRuleParamsInput';
import { LocalizedStringInput } from './LocalizedStringInput';
/**
 One row of an incentive rule: its conditions and the incentive it applies
 */
export interface IncentiveRuleRowInput {
  /** The row's id. Send the existing id to keep it; omitted, an id is generated */
  id?: string | number;
  /** Conditions on order fields other than order.items, at most one per field */
  conditions?: IncentiveRuleConditionInput[];
  /** The condition on the order items: one or more complex expressions. The path is set to order.items by the server.
Omitted, the row applies to the whole order. */
  orderItemConditions?: BusinessRuleExpressionGroupInput;
  /** action input field */
  action: IncentiveAction;
  /** The incentive's localized name. Each value is at most 1000 characters */
  name: LocalizedStringInput[];
  /** params input field */
  params?: IncentiveRuleParamsInput;
}
