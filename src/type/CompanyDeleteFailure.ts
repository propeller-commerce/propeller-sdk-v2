import { CompanyDeleteFailureReason } from '../enum/CompanyDeleteFailureReason';
/**
 Object class for CompanyDeleteFailure
 */
export interface CompanyDeleteFailure {
  /** The key from the request that was not deleted, exactly as it was sent. */
  key: string;
  /** Numeric id of the company, when it could be established. Null for a key that resolved to no company and was not itself an id. */
  companyId?: number;
  /** Why it was not deleted. */
  reason: CompanyDeleteFailureReason;
}
