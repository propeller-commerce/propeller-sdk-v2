/**
 Object class for ComputedOrderlistsResponse
 Computed orderlists result containing merged positive and negative product/cluster IDs.
 Positive orderlists are filtered to exclude any IDs that appear in negative orderlists.
 */
export interface ComputedOrderlistsResponse {
  /** Merged product IDs from positive orderlists, excluding any IDs from negative orderlists */
  positiveOrderlistsProductIds: number[];
  /** Merged product IDs from negative orderlists */
  negativeOrderListsProductIds: number[];
  /** Merged cluster IDs from positive orderlists, excluding any IDs from negative orderlists */
  positiveOrderListsClusterIds: number[];
  /** Merged cluster IDs from negative orderlists */
  negativeOrderListsClusterIds: number[];
  /** Count of positive orderlists that were merged */
  positiveOrderlistsCount: number;
  /** Count of negative orderlists that were merged */
  negativeOrderlistsCount: number;
  /** Product IDs granted by EXCLUSIVE orderlists, excluding any IDs from negative orderlists.

These are products marked exclusive that this customer has been granted access to. A product marked
exclusive is hidden from everyone who does not hold a grant for it, so this array is what makes it visible.

Unlike positive orderlists, a grant never restricts: the customer keeps their full catalogue in addition
to what is listed here. */
  exclusiveGrantProductIds: number[];
  /** Cluster IDs granted by EXCLUSIVE orderlists, excluding any IDs from negative orderlists.

Behaves exactly as exclusiveGrantProductIds, for clusters marked exclusive. Granting a cluster also
makes its member products reachable, since a clustered product's visibility is decided by its cluster. */
  exclusiveGrantClusterIds: number[];
}
