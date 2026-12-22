import { EventTrigger } from '../enum/EventTrigger';
import { LocalizedString } from './LocalizedString';
/**
 The configuration for posting a payload to a WebHook when an event gets triggered which has the url as a field to store where to post the payload to.
 */
export interface EventToWebHookConfig {
  /** The ID of the event, uuid v7 format */
  id: string;
  /** The event to trigger the action defined in the event action config */
  trigger: EventTrigger;
  /** The event code to use when the trigger is [CUSTOM_EVENT] */
  code?: string;
  /** The creation date of this EventActionConfig */
  createdAt: string;
  /** The last modified date of this EventActionConfig */
  lastModifiedAt: string;
  /** ID of the user who created this EventActionConfig */
  createdBy?: number;
  /** ID of the user who last modified this EventActionConfig */
  lastModifiedBy?: number;
  /** names field */
  names: LocalizedString[];
  /** The URL of the webhook to send the payload to */
  url: string;
  /** Whether this configuration runs when an event of its trigger is not targeted at specific event actions.

Defaults to true. A non-default configuration only runs when a send targets it by ID (`eventActionConfigIds` on the order and quote trigger mutations); on every other trigger, false means it never runs. */
  isDefault: boolean;
  /** Whether a signature salt is stored.

When true, webhook requests carry an 'X-Propeller-Signature' header. */
  hasSignatureSalt: boolean;
  /** Whether basic authentication credentials are stored.

When true, webhook requests carry an 'Authorization: Basic' header. The password is never returned. */
  hasBasicAuth: boolean;
}