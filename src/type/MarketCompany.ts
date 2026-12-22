import { Company } from './Company';
/**
 A company a market is assigned to.
 */
export interface MarketCompany {
  /** Whether this market is the company's default market. */
  isDefault: boolean;
  /** The company. */
  company?: Company;
}
