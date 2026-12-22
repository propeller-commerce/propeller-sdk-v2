import { LocalizedStringInput } from './LocalizedStringInput';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

One option of the opening question, per language.
 */
export interface GuidedSellingOpenerOptionInput {
  /** The label of this answer, up to 120 characters, one entry per language (at most 20). Every language the flow offers needs its own label. */
  labels: LocalizedStringInput[];
}
