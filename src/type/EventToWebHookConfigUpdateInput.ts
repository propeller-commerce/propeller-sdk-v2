import { EventTrigger } from '../enum/EventTrigger';
import { LocalizedStringInput } from './LocalizedStringInput';
/**
 Input object for EventToWebHookConfigUpdateInput
 */
export interface EventToWebHookConfigUpdateInput {
  /** The display names for the event per language */
  names?: LocalizedStringInput[];
  /** The event to trigger the action defined in the event action config */
  trigger?: EventTrigger;
  /** The event code to use when the trigger is [CUSTOM_EVENT] */
  code?: string;
  /** The URL of the webhook to send the payload to */
  url?: string;
  /** Whether this configuration runs when an event of its trigger is not targeted at specific event actions.

When omitted, the current value is kept. A non-default configuration only runs when a send targets it by ID (`eventActionConfigIds` on the order and quote trigger mutations); on every other trigger, false means it never runs. Cannot be null. */
  isDefault?: boolean;
}