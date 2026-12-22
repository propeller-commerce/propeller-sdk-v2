import { EventTrigger } from '../enum/EventTrigger';
import { EventActionConfigSortInput } from './EventActionConfigSortInput';
/**
 Input object for EventActionConfigSearchInput
 */
export interface EventActionConfigSearchInput {
  /** List of trigger names */
  triggers?: EventTrigger[];
  /** Codes to search for */
  codes?: string[];
  /** Pagination offset number */
  offset?: number;
  /** Pagination page number */
  page?: number;
  /** Sorting options */
  sortInputs?: EventActionConfigSortInput[];
  /** Filter by event action configuration IDs.

Only configurations with one of these IDs are returned. Each ID must be a unique UUID. When omitted or empty, configurations are not filtered by ID. */
  ids?: string[];
  /** Filter by the isDefault flag.

True returns only the configurations that run on untargeted events, false only the ones that run when targeted by ID. When omitted, both are returned. */
  isDefault?: boolean;
}