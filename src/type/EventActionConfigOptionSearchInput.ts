import { EventTrigger } from '../enum/EventTrigger';
/**
 Filters for the event action configuration options.

Without input, the configurations of all triggers and all channels are returned.
 */
export interface EventActionConfigOptionSearchInput {
  /** Only return configurations with one of these triggers.

When omitted or empty, configurations of all triggers are returned. */
  triggers?: EventTrigger[];
  /** Only return configurations that run for at least one of these channels.

A configuration without channel IDs runs for every channel and always matches; a configuration with channel IDs matches when it shares one with this list. These are the channel rules used when an event is processed. When omitted or empty, configurations are not filtered by channel. */
  channelIds?: number[];
}
