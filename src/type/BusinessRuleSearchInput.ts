import { BusinessRuleType } from '../enum/BusinessRuleType';
import { DateSearchInput } from './DateSearchInput';
/**
 Input object for BusinessRuleSearchInput
 */
export interface BusinessRuleSearchInput {
  /** type input field */
  type?: BusinessRuleType[];
  /** page input field */
  page?: number;
  /** offset input field */
  offset?: number;
  /** Search by date created */
  createdAt?: DateSearchInput;
  /** Search by date changed */
  lastModifiedAt?: DateSearchInput;
  /** Only return rules that apply to this channel: rules explicitly scoped to it plus rules that apply to all channels. */
  channelId?: number;
  /** Only return active rules (true) or only inactive rules (false). Omit to return both. This does not look at validFrom or validUntil. */
  active?: boolean;
}