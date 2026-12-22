import { Gender } from '../enum/Gender';
/**
 Initial admin user details. Provide to create/link a admin user for the tenant.
 */
export interface TenantCreationAdminUserInput {
  /** First name of the administrative user. Used for personalization and identification in administrative interfaces. Maximum length of 30 characters. */
  firstName?: string;
  /** Middle name or initial of the administrative user. Optional field for complete name representation in formal communications. Maximum length of 20 characters. */
  middleName?: string;
  /** Last name (surname) of the administrative user. Used for formal identification and sorting in administrative listings. Maximum length of 50 characters. */
  lastName?: string;
  /** Gender identity of the administrative user. Used for personalization and demographic reporting where applicable. Supports standard gender classifications with unknown as default for privacy. */
  gender?: Gender;
  /** Preferred language for user interface and communications. Two-letter ISO 639-1 language code that determines the language for system notifications and interface elements. Maximum length of 2 characters. Defaults to the tenant's `defaultAppLanguage` when omitted. */
  language?: string;
  /** Contact phone number for the administrative user. Primary phone number for urgent communications and two-factor authentication. Should follow international format with country code. Maximum length of 30 characters. */
  phone?: string;
  /** Job title or role description of the administrative user. Professional title that helps identify the user's responsibilities and authority level within the organization. Maximum length of 30 characters. */
  job?: string;
  /** Primary email address for the administrative user account. This email will be used for authentication, notifications, and system communications. Must be unique across all administrative users in the system. */
  email: string;
}
