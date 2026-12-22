/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

One answer the customer gave: the option they picked, or what they typed instead. Exactly one of optionId and text is set.
 */
export interface GuidedSellingAnswerInput {
  /** The questionId of the question that was answered, as the runtime returned it, 1 to 64 characters. */
  questionId: string | number;
  /** The optionId of the option the customer picked, as the runtime returned it, 1 to 64 characters. */
  optionId?: string | number;
  /** What the customer typed instead of picking an option, 1 to 4,000 characters. Only the first 1,000 are read, so cap the field at 1,000. It is read as the answer to this question, so a short reply such as "yes" means something. */
  text?: string;
}
