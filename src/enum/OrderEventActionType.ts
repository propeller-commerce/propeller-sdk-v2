/**
 * @enum OrderEventActionType
 What an event action configured for an order or quote trigger does
 */
export enum OrderEventActionType {
  /** Sends an e-mail */
  SEND_EMAIL = "SEND_EMAIL",
  /** Posts the order to a webhook, e.g. of an ERP integration */
  POST_TO_WEBHOOK = "POST_TO_WEBHOOK",
}
