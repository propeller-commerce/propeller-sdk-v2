import { GuidedSellingOption } from './GuidedSellingOption';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

The next question to show, with its options.
 */
export interface GuidedSellingQuestion {
  /** Flow version this step was produced on. There is nothing to send back: question ids carry it. */
  version: number;
  /** Identifier of this question. Send it back in answers, with the option the customer picked or the text they typed. It carries the flow version, which is what keeps a conversation on its version. */
  questionId: string | number;
  /** In the language of the request. */
  question: string;
  /** One short line acknowledging what the customer just said. Absent on the opener. */
  acknowledgement?: string;
  /** The answers the customer can choose from, two to six. */
  options: GuidedSellingOption[];
  /** Whether the customer may type an answer instead of choosing an option: always the flow's freeText setting. */
  freeTextAllowed: boolean;
}
