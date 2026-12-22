import { AdminUserPreferenceScope } from '../enum/AdminUserPreferenceScope';
/**
 Input for creating a preference of an administrative user.
 */
export interface AdminUserPreferenceCreateInput {
  /** Identifier of the administrative user the preference is created for. Defaults to the authenticated admin user. Creating a preference for another admin user requires a role. */
  adminUserId?: number;
  /** The kind of preference, defined by the client. For example 'dataTable' for table column layouts. Between 1 and 64 characters. */
  type: string;
  /** Identifies one preference within its type, for example the name of a table. Must not be empty. Between 1 and 128 characters. */
  key: string;
  /** Whether the preference applies in every tenant (GLOBAL) or only in the tenant of this request (TENANT). Cannot be changed afterwards. */
  scope: AdminUserPreferenceScope;
  /** The preference to store. Must be a JSON object of at most 32 KB when serialized. */
  value: any;
}
