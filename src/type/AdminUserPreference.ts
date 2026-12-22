import { AdminUser } from './AdminUser';
import { AdminUserPreferenceScope } from '../enum/AdminUserPreferenceScope';
/**
 A single preference of an administrative user, such as the column layout of one table or the chosen theme. The value is opaque to the platform: its shape is owned by the client that stores it.
 */
export interface AdminUserPreference {
  /** Unique identifier of the preference. */
  id: string | number;
  /** The kind of preference, defined by the client. For example 'dataTable' for table column layouts or 'theme' for the colour theme. */
  type: string;
  /** Identifies one preference within its type. For example the name of the table a 'dataTable' preference belongs to. Together with the type and the scope it is unique per admin user. */
  key: string;
  /** The stored preference. A JSON object whose shape is owned by the client that stores it. */
  value: any;
  /** Timestamp when the preference was created. */
  createdAt: string;
  /** Timestamp when the preference was last modified. */
  lastModifiedAt: string;
  /** Whether the preference applies in every tenant (GLOBAL) or only in the tenant it was created in (TENANT). */
  scope: AdminUserPreferenceScope;
  /** The administrative user the preference belongs to. */
  adminUser: AdminUser;
}
