import { GuidedSellingCatalogueInput } from './GuidedSellingCatalogueInput';
import { GuidedSellingSettingsInput } from './GuidedSellingSettingsInput';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Everything that decides how one version behaves. Supplied whole; the runtime fetches nothing.
 */
export interface GuidedSellingFlowVersionContentInput {
  /** The selling knowledge, as markdown, 1 to 200,000 characters, in the authored language like the catalogue. This is what the model follows, including which add-ons go with which product. */
  instruction: string;
  /** What the flow may advise, with only the data it needs to decide. */
  catalogue: GuidedSellingCatalogueInput;
  /** Languages, the opening question, the question budget and the model. */
  settings: GuidedSellingSettingsInput;
}
