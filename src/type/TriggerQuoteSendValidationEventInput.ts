/**
 Input object for TriggerQuoteSendValidationEventInput
 */
export interface TriggerQuoteSendValidationEventInput {
  /** The ID of the order you want to fire the event for */
  orderId: number;
  /** Optionally provide a language, when omitted the order language will be used */
  language?: string;
  /** Optionally target the send at specific event actions, by the ids `orderEventActions` lists for this trigger. When given, exactly these event actions of the trigger run, default or not, and the trigger's other actions (the default ones included) do not, so a selection without an e-mail action sends no e-mail; several e-mail actions may be selected. Each id must be an event action configured in the Event Action Manager for this trigger that runs on the channel of the send (`channelId`, else the order's channel), otherwise EVENT_ACTION_CONFIG_NOT_ALLOWED_ERROR is returned. When omitted or empty, the send is not targeted and the trigger's default actions (`isDefault`) run */
  eventActionConfigIds?: string[];
}