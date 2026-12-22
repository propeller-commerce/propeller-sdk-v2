/**
 The parts to remove from one machine, by sku or by part id.
 */
export interface MachineRemovePartsInput {
  /** The skus to remove, at least one and at most 1000, compared exactly, letter case included. Every part of the machine with one of them is removed. Give either skus or partIds, not both. */
  skus?: string[];
  /** The ids of the parts to remove, at least one and at most 1000: for removing one of several parts with the same sku. Letter case does not matter. Give either skus or partIds, not both. */
  partIds?: (string | number)[];
}
