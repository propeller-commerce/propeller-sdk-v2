import { GuidedSellingConversationTurnResponse } from './GuidedSellingConversationTurnResponse';
import { GuidedSellingOutcome } from './GuidedSellingOutcome';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

One customer conversation: the steps a storefront sent under the same conversationId.
 */
export interface GuidedSellingConversation {
  /** The conversationId the storefront sent with its steps. */
  id: string | number;
  /** The flow the conversation ran on. */
  flowId: string | number;
  /** The flow version the conversation ran on. */
  version: number;
  /** Language of the conversation, Propeller format (e.g. EN). */
  language: string;
  /** Moment of the first step. */
  createdAt: string;
  /** Moment of the latest step. */
  lastModifiedAt: string;
  /** Number of steps recorded: the opener, going back and failed steps included. A repeat of the latest step with the same result is not recorded again, and a conversation records at most 100. */
  turnCount: number;
  /** True once the conversation reached an advice. */
  completed: boolean;
  /** The steps of the conversation, a page at a time, in the order the customer lived them, each with the model calls behind its state. Answers can contain customer-typed text. Selected on a list, every conversation's page comes from one read. */
  turns?: GuidedSellingConversationTurnResponse;
  /** What the storefront reported, oldest first: at most 50. Selected on a list, every conversation's outcomes come from one read. */
  outcomes: GuidedSellingOutcome[];
}
