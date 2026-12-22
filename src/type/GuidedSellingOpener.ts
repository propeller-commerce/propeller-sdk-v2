import { GuidedSellingOpenerOption } from './GuidedSellingOpenerOption';
import { LocalizedString } from './LocalizedString';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

The opening question, authored per language.
 */
export interface GuidedSellingOpener {
  /** The opening question, one entry per language. */
  questions: LocalizedString[];
  /** The answers to the opening question, in the order they are shown. */
  options: GuidedSellingOpenerOption[];
}
