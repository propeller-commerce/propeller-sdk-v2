import { AdminUserPreference } from './AdminUserPreference';
/**
 Object class for AdminUserPreferenceResponse
 */
export interface AdminUserPreferenceResponse {
  /** List of items of type AdminUserPreference */
  items: AdminUserPreference[];
  /** Total number of items found */
  itemsFound: number;
  /** The amount of items to show per page */
  offset: number;
  /** The current page */
  page: number;
  /** Total amount of pages */
  pages: number;
  /** Start position of the current page */
  start: number;
  /** End position of the current page */
  end: number;
}
