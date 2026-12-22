import { EventTrigger } from '../enum/EventTrigger';
import { LocalizedString } from './LocalizedString';
/**
 Base interface for event action configuration entities
 */
export interface IEventActionConfig {
  /** Configuration identifier */
  id: string;
  /** Whether this configuration runs when an event of its trigger is not targeted at specific event actions.

Defaults to true. A non-default configuration only runs when a send targets it by ID (`eventActionConfigIds` on the order and quote trigger mutations); on every other trigger, false means it never runs. */
  isDefault: boolean;
}