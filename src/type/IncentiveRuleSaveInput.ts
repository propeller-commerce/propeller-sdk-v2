import { BusinessRuleHitPolicyOption } from '../enum/BusinessRuleHitPolicyOption';
import { IncentiveRuleRowInput } from './IncentiveRuleRowInput';
/**
 Input for replacing all rows of an incentive rule in one write
 */
export interface IncentiveRuleSaveInput {
  /** The ID of the incentive rule */
  ruleId: string | number;
  /** The table's hitPolicy; omitted, the current one is kept */
  hitPolicy?: BusinessRuleHitPolicyOption;
  /** The complete list of rows, in evaluation order */
  rows: IncentiveRuleRowInput[];
}
