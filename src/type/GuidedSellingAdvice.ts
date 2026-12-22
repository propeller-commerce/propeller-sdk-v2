import { GuidedSellingAdviceItem } from './GuidedSellingAdviceItem';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

The recommendation that ends a conversation.
 */
export interface GuidedSellingAdvice {
  /** Flow version this advice was produced on. */
  version: number;
  /** One line that sums up the advice, in the language of the request. */
  headline: string;
  /** Best first: the order is the ranking. At most 3, plain products and configured clusters mixed. Empty when nothing in the catalogue can meet the need; the headline then says so, and the storefront should offer a way to contact a specialist. */
  items: GuidedSellingAdviceItem[];
}
