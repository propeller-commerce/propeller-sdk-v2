import { GuidedSellingModelInput } from './GuidedSellingModelInput';
import { GuidedSellingOpenerInput } from './GuidedSellingOpenerInput';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

How the flow behaves.
 */
export interface GuidedSellingSettingsInput {
  /** Authored language, two letters as everywhere in Propeller (e.g. EN). */
  language: string;
  /** Languages this flow may answer in, up to 20, two letters each. The authored language is added when missing. */
  languages?: string[];
  /** The first question. Authored, so it is served instantly and without a model call. */
  opener: GuidedSellingOpenerInput;
  /** Whether the customer may type instead of choosing an option. The wording around the field is the storefront's. */
  freeText?: boolean;
  /** Exchanges before advice is forced, 1 to 20, the opener's answer included. Picked and typed answers both count. */
  maxQuestions?: number;
  /** Which model answers and how hard it thinks. Defaults to the service's model at medium effort. */
  model?: GuidedSellingModelInput;
}
