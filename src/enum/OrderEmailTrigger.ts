/**
 * @enum OrderEmailTrigger
 The order and quote send triggers whose event actions can be listed (`orderEventActions`) and targeted (`eventActionConfigIds`)
 */
export enum OrderEmailTrigger {
  /** The order confirmation e-mail, sent by `triggerOrderSendConfirm` */
  ORDER_SEND_CONFIRMATION = "ORDER_SEND_CONFIRMATION",
  /** The quote proposal e-mail to the customer, sent by `triggerQuoteSend` */
  QUOTE_SEND = "QUOTE_SEND",
  /** The confirmation e-mail after a quote is requested, sent by `triggerQuoteSendRequest` */
  QUOTE_SEND_REQUEST = "QUOTE_SEND_REQUEST",
  /** The quote validation e-mail to a senior account manager, sent by `triggerQuoteSendValidation` */
  QUOTE_SEND_VALIDATION = "QUOTE_SEND_VALIDATION",
}
