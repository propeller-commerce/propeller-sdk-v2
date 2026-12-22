import { GuidedSellingOpenerOptionInput } from './GuidedSellingOpenerOptionInput';
import { LocalizedStringInput } from './LocalizedStringInput';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

The opening question. Static text, so it is authored per language rather than generated.
 */
export interface GuidedSellingOpenerInput {
  /** The opening question, up to 300 characters, one entry per language (at most 20). Every language the flow offers needs its own text. */
  questions: LocalizedStringInput[];
  /** The answers to the opening question, two to six, in the order they are shown. Labels must be distinct within a language. */
  options: GuidedSellingOpenerOptionInput[];
}
