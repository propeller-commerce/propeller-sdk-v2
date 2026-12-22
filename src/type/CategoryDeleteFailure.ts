import { CategoryDeleteFailureReason } from '../enum/CategoryDeleteFailureReason';
/**
 Object class for CategoryDeleteFailure
 */
export interface CategoryDeleteFailure {
  /** The key from the request that was not deleted, exactly as it was sent. */
  key: string;
  /** Numeric id of the category, when it could be established. Null for a key that resolved to no category and was not itself an id. */
  categoryId?: number;
  /** Why it was not deleted. */
  reason: CategoryDeleteFailureReason;
}
