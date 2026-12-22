import { GuidedSellingModel } from './GuidedSellingModel';
import { GuidedSellingOpener } from './GuidedSellingOpener';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

How the guide behaves.
 */
export interface GuidedSellingSettings {
  /** Authored language, Propeller format (e.g. EN). */
  language: string;
  /** Languages the guide may answer in; the authored language is one of them. */
  languages: string[];
  /** The first question. */
  opener: GuidedSellingOpener;
  /** Whether the customer may type instead of choosing an option. */
  freeText: boolean;
  /** Exchanges before advice is forced. */
  maxQuestions: number;
  /** Which model answers and how hard it thinks. */
  model: GuidedSellingModel;
}
