import { EventAction } from '../enum/EventAction';
import { EventTrigger } from '../enum/EventTrigger';
import { LocalizedString } from './LocalizedString';
/**
 An event action configuration a send can target by ID.

Only identifies the configuration and its action; webhook URLs, authentication settings and e-mail templates are not exposed.
 */
export interface EventActionConfigOption {
  /** Unique identifier of the event action configuration; pass it in `eventActionConfigIds` to target the configuration. */
  id: string;
  /** The trigger of the configuration: it can only be targeted by an event of this trigger. */
  trigger: EventTrigger;
  /** What the configuration does when it runs: send an e-mail or post to a webhook. */
  action: EventAction;
  /** Localized display names of the event action configuration. */
  names: LocalizedString[];
  /** Whether the configuration runs when an event of its trigger is not targeted at specific event actions. A non-default configuration only runs when targeted by ID. */
  isDefault: boolean;
}
