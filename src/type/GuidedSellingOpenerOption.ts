import { LocalizedString } from './LocalizedString';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

One option of the opening question, per language.
 */
export interface GuidedSellingOpenerOption {
  /** The label of this answer, one entry per language. */
  labels: LocalizedString[];
}
