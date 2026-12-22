/**
 * @enum CashRounding
 BETA: markets can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Cash rounding step for the order total of a market. Only the order total is rounded.
No value means no rounding.
 */
export enum CashRounding {
  /** Round the order total to 0.05, as for the Swiss franc (CHF). */
  STEP_0_05 = "STEP_0_05",
  /** Round the order total to 0.10, as for the New Zealand dollar (NZD). */
  STEP_0_10 = "STEP_0_10",
  /** Round the order total to 0.50, as for the Danish krone (DKK). */
  STEP_0_50 = "STEP_0_50",
  /** Round the order total to whole units, as for the Swedish krone (SEK). */
  STEP_1 = "STEP_1",
}
