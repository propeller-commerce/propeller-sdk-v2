/**
 Filter on a single-value integer field. Matches values in the list, or, with exclude, any value not in the list. includeNull also matches records where the field is empty. Omitted fields take their defaults; an all-default object applies no filter.
 */
export interface IntSearchInput {
  /** Values to match, or, with exclude, values to leave out. Empty with exclude means: has any value. */
  values?: number[];
  /** Also match records where the field is empty. */
  includeNull?: boolean;
  /** Match records whose field has a value that is not in values, instead of one that is. */
  exclude?: boolean;
}
