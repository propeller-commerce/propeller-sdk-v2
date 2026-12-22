/**
 Why one line could not be priced. Set only when `price` is null.
 */
export interface PriceLineError {
  /** Stable error code, e.g. NO_PRICES_FOUND. */
  code: string;
  /** Human-readable explanation. Do not parse this; read `code`. */
  message: string;
}
