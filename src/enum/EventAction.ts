/**
 * @enum EventAction
 Available actions that can be executed in response to system events for automated workflow processing and notifications
 */
export enum EventAction {
  /** Send HTTP POST request to external webhook endpoint. Used for integrating with external systems and triggering third-party workflows when events occur. */
  POST_TO_WEBHOOK = "POST_TO_WEBHOOK",
  /** Send email notification to specified recipients. Used for automated email communications including confirmations, alerts, and notifications based on system events. */
  SEND_EMAIL = "SEND_EMAIL",
}
