/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

One answer the customer gave, as they saw it: an option they picked, or what they typed instead.
 */
export interface GuidedSellingConversationAnswer {
  /** Identifier of the question that was answered. */
  questionId: string | number;
  /** The question text, in the language of the conversation. */
  question: string;
  /** Identifier of the option the customer picked. Null when they typed. */
  optionId?: string | number;
  /** The label of the picked option, or what the customer typed. Typed text is personal data; it is kept until the flow is deleted, or for the retention period when one is set. */
  answer: string;
  /** True when the customer typed this answer instead of picking an option. */
  typed: boolean;
}
