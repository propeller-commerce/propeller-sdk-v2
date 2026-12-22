/**
 Input object for CartProcessInput
 */
export interface CartProcessInput {
  /** Initial order status to set on the order that will be created from this cart */
  orderStatus: string;
  /** Language of the order that will be created from this cart. Order confirmation email will be sent in that language. */
  language?: string;
  /** Origin of the order, e.g. the sales channel or integration that placed it.

    Stored on the created order and included in the order.created event. Defaults to 'webshop' when omitted. Maximum length of 50 characters. HTML tags will be automatically removed for security. */
  source?: string;
  /** ID of the account manager responsible for the order.

    Stored on the created order and included in the order.created event. Left empty when omitted. */
  accountManagerId?: number;
}