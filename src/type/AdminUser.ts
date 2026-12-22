import { AdminUserPreferenceResponse } from './AdminUserPreferenceResponse';
import { Gender } from '../enum/Gender';
import { TenantResponse } from './TenantResponse';
/**
 Object class for AdminUser
 */
export interface AdminUser {
  /** id field */
  id: string | number;
  /** email field */
  email: string;
  /** gender field */
  gender?: Gender;
  /** firstName field */
  firstName?: string;
  /** middleName field */
  middleName?: string;
  /** lastName field */
  lastName?: string;
  /** language field */
  language?: string;
  /** phone field */
  phone?: string;
  /** job field */
  job?: string;
  /** createdAt field */
  createdAt: string;
  /** createdBy field */
  createdBy: number;
  /** lastModifiedAt field */
  lastModifiedAt: string;
  /** lastModifiedBy field */
  lastModifiedBy: number;
  /** tenants field */
  tenants: TenantResponse;
  /** Whether the administrative user must sign in with two-factor authentication.

    True when any tenant the user can access has forceMfa enabled; platform staff can access every tenant, so for them it is true as soon as any tenant has it.
    Null when the tenant settings cannot be read at the moment: treat null as unknown, not as false. */
  mfaRequired?: boolean;
  /** Retrieve the preferences of the administrative user.

    Returns the global preferences of the admin user together with the preferences scoped to the tenant of the request. An admin user can always read their own preferences; reading those of another admin user requires a role. Resolved per admin user, so select it on a single admin user rather than on a list.

    Possible errors:
    - ADMIN_USER_PREFERENCE_NOT_FOUND_ERROR: The preferences belong to another admin user
    - ADMIN_USER_PREFERENCE_LIST_ERROR: Error occurred while retrieving preferences

    AUTH: Role=[user.OWNER,user.EDITOR,user.VIEWER] OR ('user is authenticated') */
  preferences?: AdminUserPreferenceResponse;
}