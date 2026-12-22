import { BusinessRuleType } from '../enum/BusinessRuleType';
import { LocalizedStringInput } from './LocalizedStringInput';
/**
 Input object for BusinessRuleCreateInput
 */
export interface BusinessRuleCreateInput {
  /** name input field */
  name: LocalizedStringInput[];
  /** type input field */
  type: BusinessRuleType;
  /** Channel ids this rule applies to. Omit or pass an empty list to apply the rule to every channel in the tenant. */
  channelIds?: number[];
  /** Whether the rule is applied. An inactive rule stays stored and editable but is skipped when rules are executed. Omit to create an active rule; null is rejected. */
  active?: boolean;
  /** Start of the period in which the rule is applied, inclusive, as a UTC instant. Must not be later than validUntil. Omit or pass null for no start. */
  validFrom?: string;
  /** End of the period in which the rule is applied, inclusive, as a UTC instant. Must not be earlier than validFrom. Omit or pass null for no end. */
  validUntil?: string;
  /** Localized description of the business rule, one entry per language, at most 50 entries of at most 2000 characters. Omit or pass null for no description. */
  description?: LocalizedStringInput[];
}