import { GuidedSellingCatalogue } from './GuidedSellingCatalogue';
import { GuidedSellingSettings } from './GuidedSellingSettings';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Everything that decides how one version behaves, as it was supplied. The model key is not part of it: that is never returned.
 */
export interface GuidedSellingFlowVersionContent {
  /** The selling knowledge, as markdown. This is what the model follows. */
  instruction: string;
  /** What the guide may advise. */
  catalogue: GuidedSellingCatalogue;
  /** Languages, the opening question, the question budget and the model. */
  settings: GuidedSellingSettings;
}
