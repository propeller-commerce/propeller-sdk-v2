import { LocalizedStringInput } from './LocalizedStringInput';
/**
 Input object for BusinessRuleUpdateInput
 */
export interface BusinessRuleUpdateInput {
  /** name input field */
  name: LocalizedStringInput[];
  /** Channel ids this rule applies to. Omit to leave the current channel scope unchanged, or pass an empty list to apply the rule to every channel in the tenant. */
  channelIds?: number[];
  /** Whether the rule is applied. An inactive rule stays stored and editable but is skipped when rules are executed. Omit to leave it unchanged; null is rejected. */
  active?: boolean;
  /** Start of the period in which the rule is applied, inclusive, as a UTC instant. Must not be later than validUntil. Omit to leave it unchanged, or pass null to remove the start. When only one bound is sent it is checked against the stored other bound. */
  validFrom?: string;
  /** End of the period in which the rule is applied, inclusive, as a UTC instant. Must not be earlier than validFrom. Omit to leave it unchanged, or pass null to remove the end. When only one bound is sent it is checked against the stored other bound. */
  validUntil?: string;
  /** Localized description of the business rule, one entry per language, at most 50 entries of at most 2000 characters. Omit to leave it unchanged, or pass null or an empty list to remove it. */
  description?: LocalizedStringInput[];
}