import { AdminUserPreference } from '../type/AdminUserPreference';
import { AdminUserPreferenceCreateInput } from '../type/AdminUserPreferenceCreateInput';
import { AdminUserPreferenceResponse } from '../type/AdminUserPreferenceResponse';
import { AdminUserPreferenceSearchInput } from '../type/AdminUserPreferenceSearchInput';
import { ContactBulkDeleteResponse } from '../type/ContactBulkDeleteResponse';
import { GraphQLClient } from '../client/GraphQLClient';
import { runOperation } from './runOperation';
import { document as viewerDoc } from '../generated/operations/viewer';
import { document as loginDoc } from '../generated/operations/login';
import { document as userDoc } from '../generated/operations/user';
import { document as authenticationDoc } from '../generated/operations/authentication';
import { document as contactRegisterDoc } from '../generated/operations/contactRegister';
import { document as contactCreateAccountDoc } from '../generated/operations/contactCreateAccount';
import { document as contactDeleteAccountDoc } from '../generated/operations/contactDeleteAccount';
import { document as customerRegisterDoc } from '../generated/operations/customerRegister';
import { document as triggerPasswordSendResetEmailEventDoc } from '../generated/operations/triggerPasswordSendResetEmailEvent';
import { document as claimsResetDoc } from '../generated/operations/claimsReset';
import { document as triggerContactSendWelcomeEmailEventDoc } from '../generated/operations/triggerContactSendWelcomeEmailEvent';
import { document as triggerCustomerSendWelcomeEmailEventDoc } from '../generated/operations/triggerCustomerSendWelcomeEmailEvent';
import { document as adminUserPreferenceDoc } from '../generated/operations/adminUserPreference';
import { document as adminUserPreferencesDoc } from '../generated/operations/adminUserPreferences';
import { document as adminUserPreferenceCreateDoc } from '../generated/operations/adminUserPreferenceCreate';
import { document as adminUserPreferenceUpdateDoc } from '../generated/operations/adminUserPreferenceUpdate';
import { document as adminUserPreferenceDeleteDoc } from '../generated/operations/adminUserPreferenceDelete';
import { document as adminUserMfaResetDoc } from '../generated/operations/adminUserMfaReset';
import { document as contactDeleteBulkDoc } from '../generated/operations/contactDeleteBulk';
import type { AdminUserPreferenceUpdateVariables } from '../generated/operationVariables';

import type { Contact } from '../type/Contact';
import type { Customer } from '../type/Customer';
import type { LoginInput } from '../type/LoginInput';
import type { Login } from '../type/Login';
import type { GCIPUser } from '../type/GCIPUser';
import type { AttributeResultSearchInput } from '../type/AttributeResultSearchInput';
import type { ContactPurchaseAuthorizationConfigSearchInput } from '../type/ContactPurchaseAuthorizationConfigSearchInput';
import type { RegisterContactInput } from '../type/RegisterContactInput';
import type { RegisterCustomerInput } from '../type/RegisterCustomerInput';
import type { RegisterContactResponse } from '../type/RegisterContactResponse';
import type { RegisterCustomerResponse } from '../type/RegisterCustomerResponse';
import type { Logout } from '../type/Logout';
import type {
  ContactCompaniesSearchInput,
  PasswordRecoveryLinkInput,
  TriggerContactSendWelcomeEmailEventInput,
  TriggerCustomerSendWelcomeEmailEventInput,
} from '../type';
import type { ContactCreateAccountVariables, ContactDeleteAccountVariables, ContactRegisterVariables, CustomerRegisterVariables, UserVariables, ViewerVariables } from '../generated/operationVariables';

/**
 * Union type for `viewer` / `user` query results — schema returns either a
 * Contact or a Customer, discriminated via `__typename`.
 */
export type ViewerResult = Contact | Customer;

/** Simplified input object for password reset requests. */
export interface PasswordResetInput {
  /** The email address of the user to generate the recovery link for */
  email: string;
  /** The page the user will be redirected to after the user changed their password */
  redirectUrl?: string;
  /** Text to display that will lead to link when clicked */
  linkText?: string;
  /** The subject of the email (optional, will use default if not provided) */
  subject?: string;
  /** Language for the email (optional) */
  language?: string;
  /** The id of the site to use when sending the email (optional) */
  siteId?: number;
}

/** Input arguments for the `viewer` query. */
export interface ViewerInput {
  /** Contact attributes input arguments */
  contactAttributesInput?: AttributeResultSearchInput;
  /** Contact purchase authorization config input arguments */
  contactPAConfigInput?: ContactPurchaseAuthorizationConfigSearchInput;
  /** Company attributes input arguments */
  companyAttributesInput?: AttributeResultSearchInput;
  /** Customer attributes input arguments */
  customerAttributesInput?: AttributeResultSearchInput;
  /** Contact companies search input arguments */
  contactCompaniesSearchInput?: ContactCompaniesSearchInput;
}

/** Input arguments for the `contactRegister` mutation. */
export interface ContactRegisterInput {
  /** Contact registration input data */
  contactRegisterInput: RegisterContactInput;
  /** Contact attributes input arguments */
  contactAttributesInput?: AttributeResultSearchInput;
  /** Contact purchase authorization config input arguments */
  contactPAConfigInput?: ContactPurchaseAuthorizationConfigSearchInput;
  /** Company attributes input arguments */
  companyAttributesInput?: AttributeResultSearchInput;
}

/** Input arguments for the `customerRegister` mutation. */
export interface CustomerRegisterInput {
  /** Customer registration input data */
  customerRegisterInput: RegisterCustomerInput;
  /** Customer attributes input arguments */
  customerAttributesInput?: AttributeResultSearchInput;
}

/**
 * Factory for user-related GraphQL operations. Methods preserve the v0.9.x
 * surface: same names, same parameter shapes, returns are now plain objects
 * (with `__typename` available for discrimination, not class instances).
 */
export function userService(client: GraphQLClient) {
  return {
    /**
     * Get current viewer information (authenticated user).
     * Returns `Contact | Customer` — discriminate on `result.__typename`.
     */
    async getViewer(variables: ViewerVariables): Promise<ViewerResult> {
      const result = await runOperation<{ viewer: ViewerResult }>(client, viewerDoc, 'viewer', variables);
      return result.data.viewer as ViewerResult;
    },

    /** Login with credentials. */
    async login(input: LoginInput): Promise<Login> {
      const result = await runOperation<{ login: Login }>(client, loginDoc, 'login', { input });
      return result.data.login as Login;
    },

    /**
     * Get user by id or login (mutually exclusive — provide one).
     * Returns `Contact | Customer` — discriminate on `result.__typename`.
     */
    async getUser(variables: UserVariables): Promise<ViewerResult> {
      const result = await runOperation<{ user: ViewerResult }>(client, userDoc, 'user', variables);
      return result.data.user as ViewerResult;
    },

    /** Get authentication information for user by email. */
    async authenticate(email: string): Promise<GCIPUser> {
      const result = await runOperation<{ authentication: GCIPUser }>(client, authenticationDoc, 'authentication', { email });
      return result.data.authentication as GCIPUser;
    },

    /** Register a new contact. */
    async registerContact(variables: ContactRegisterVariables): Promise<RegisterContactResponse> {
      const result = await runOperation<{ contactRegister: RegisterContactResponse }>(client, contactRegisterDoc, 'contactRegister', variables);
      return result.data.contactRegister as RegisterContactResponse;
    },

    /**
     * Give an existing contact (one without a login) a webshop login.
     *
     * The response carries a session (tokens) for that contact: run this server-side
     * only and never return the response to a browser. The API allows it only under
     * an elevated (order-editor) key; the storefront key gets FORBIDDEN. It is not in
     * the default `orderEditorMutations`, so use a client whose `apiKey` is that key,
     * or list `contactCreateAccount` there yourself.
     */
    async createContactAccount(variables: ContactCreateAccountVariables): Promise<RegisterContactResponse> {
      const result = await runOperation<{ contactCreateAccount: RegisterContactResponse }>(client, contactCreateAccountDoc, 'contactCreateAccount', variables);
      return result.data.contactCreateAccount as RegisterContactResponse;
    },

    /** Remove a contact's webshop login. The contact itself is kept. Needs the order-editor key, like `createContactAccount`. */
    async deleteContactAccount(variables: ContactDeleteAccountVariables): Promise<boolean> {
      const result = await runOperation<{ contactDeleteAccount: boolean }>(client, contactDeleteAccountDoc, 'contactDeleteAccount', variables);
      return result.data.contactDeleteAccount;
    },

    /** Register a new customer. */
    async registerCustomer(variables: CustomerRegisterVariables): Promise<RegisterCustomerResponse> {
      const result = await runOperation<{ customerRegister: RegisterCustomerResponse }>(client, customerRegisterDoc, 'customerRegister', variables);
      return result.data.customerRegister as RegisterCustomerResponse;
    },

    /** Send a password reset email to the specified user. */
    async sendPasswordResetEmail(input: PasswordResetInput): Promise<boolean> {
      const passwordResetInput: PasswordRecoveryLinkInput = {
        email: input.email,
        redirectUrl: input.redirectUrl,
        language: input.language,
      };
      const result = await runOperation<{ triggerPasswordSendResetEmailEvent: boolean }>(
        client,
        triggerPasswordSendResetEmailEventDoc,
        'triggerPasswordSendResetEmailEvent',
        { input: passwordResetInput }
      );
      return result.data.triggerPasswordSendResetEmailEvent;
    },

    /** Resets all claims for a user by email. */
    async claimsReset(uid: string, email: string): Promise<boolean> {
      const result = await runOperation<{ claimsReset: boolean }>(client, claimsResetDoc, 'claimsReset', { uid, email });
      return result.data.claimsReset;
    },

    /** Sends a welcome email to a contact. */
    async triggerContactSendWelcomeEmailEvent(
      input: TriggerContactSendWelcomeEmailEventInput
    ): Promise<boolean> {
      const result = await runOperation<{ triggerContactSendWelcomeEmailEvent: boolean }>(
        client,
        triggerContactSendWelcomeEmailEventDoc,
        'triggerContactSendWelcomeEmailEvent',
        { input }
      );
      return result.data.triggerContactSendWelcomeEmailEvent;
    },

    /** Sends a welcome email to a customer. */
    async triggerCustomerSendWelcomeEmailEvent(
      input: TriggerCustomerSendWelcomeEmailEventInput
    ): Promise<boolean> {
      const result = await runOperation<{ triggerCustomerSendWelcomeEmailEvent: boolean }>(
        client,
        triggerCustomerSendWelcomeEmailEventDoc,
        'triggerCustomerSendWelcomeEmailEvent',
        { input }
      );
      return result.data.triggerCustomerSendWelcomeEmailEvent;
    },
    /**
     * Fetches one admin user preference.
     * @param id Preference id
     */
    async getAdminUserPreference(id: string): Promise<AdminUserPreference> {
      const result = await runOperation<{ adminUserPreference: AdminUserPreference }>(client, adminUserPreferenceDoc, 'adminUserPreference', { id });
      return result.data.adminUserPreference;
    },
    /**
     * Lists admin user preferences, a page at a time.
     * @param input Search input
     */
    async getAdminUserPreferences(input?: AdminUserPreferenceSearchInput): Promise<AdminUserPreferenceResponse> {
      const result = await runOperation<{ adminUserPreferences: AdminUserPreferenceResponse }>(client, adminUserPreferencesDoc, 'adminUserPreferences', { input });
      return result.data.adminUserPreferences;
    },
    /**
     * Creates an admin user preference.
     * @param input Preference input data
     */
    async createAdminUserPreference(input: AdminUserPreferenceCreateInput): Promise<AdminUserPreference> {
      const result = await runOperation<{ adminUserPreferenceCreate: AdminUserPreference }>(client, adminUserPreferenceCreateDoc, 'adminUserPreferenceCreate', { input });
      return result.data.adminUserPreferenceCreate;
    },
    /**
     * Updates an admin user preference.
     * @param variables Variables of the `adminUserPreferenceUpdate` operation
     */
    async updateAdminUserPreference(variables: AdminUserPreferenceUpdateVariables): Promise<AdminUserPreference> {
      const result = await runOperation<{ adminUserPreferenceUpdate: AdminUserPreference }>(client, adminUserPreferenceUpdateDoc, 'adminUserPreferenceUpdate', variables);
      return result.data.adminUserPreferenceUpdate;
    },
    /**
     * Deletes an admin user preference.
     * @param id Preference id
     */
    async deleteAdminUserPreference(id: string): Promise<boolean> {
      const result = await runOperation<{ adminUserPreferenceDelete: boolean }>(client, adminUserPreferenceDeleteDoc, 'adminUserPreferenceDelete', { id });
      return result.data.adminUserPreferenceDelete;
    },
    /**
     * Resets the multi-factor authentication of an admin user.
     * @param email Email address of the admin user
     */
    async resetAdminUserMfa(email: string): Promise<boolean> {
      const result = await runOperation<{ adminUserMfaReset: boolean }>(client, adminUserMfaResetDoc, 'adminUserMfaReset', { email });
      return result.data.adminUserMfaReset;
    },
    /**
     * Deletes several contacts. Contacts that could not be deleted are in `failures`.
     * @param ids Contact ids
     */
    async deleteContacts(ids: number[]): Promise<ContactBulkDeleteResponse> {
      const result = await runOperation<{ contactDeleteBulk: ContactBulkDeleteResponse }>(client, contactDeleteBulkDoc, 'contactDeleteBulk', { ids });
      return result.data.contactDeleteBulk;
    },
  };
}

/**
 * Backwards-compatible class form. New code should call `userService(client)`.
 */
export class UserService {
  private readonly _svc: ReturnType<typeof userService>;
  constructor(client: GraphQLClient) {
    this._svc = userService(client);
  }
  /**
   * Get current viewer information (authenticated user).
   * Returns `Contact | Customer` — discriminate on `result.__typename`.
   */
  getViewer(variables: ViewerVariables): Promise<ViewerResult> {
    return this._svc.getViewer(variables);
  }
  /** Login with credentials. */
  login(input: LoginInput): Promise<Login> {
    return this._svc.login(input);
  }
  /**
   * Get user by id or login (mutually exclusive — provide one).
   * Returns `Contact | Customer` — discriminate on `result.__typename`.
   */
  getUser(variables: UserVariables): Promise<ViewerResult> {
    return this._svc.getUser(variables);
  }
  /** Get authentication information for user by email. */
  authenticate(email: string): Promise<GCIPUser> {
    return this._svc.authenticate(email);
  }
  /** Register a new contact. */
  registerContact(variables: ContactRegisterVariables): Promise<RegisterContactResponse> {
    return this._svc.registerContact(variables);
  }
  /** Give an existing contact a webshop login. Server-side only: the response carries the contact's session. */
  createContactAccount(variables: ContactCreateAccountVariables): Promise<RegisterContactResponse> {
    return this._svc.createContactAccount(variables);
  }
  /** Remove a contact's webshop login. The contact itself is kept. */
  deleteContactAccount(variables: ContactDeleteAccountVariables): Promise<boolean> {
    return this._svc.deleteContactAccount(variables);
  }
  /** Register a new customer. */
  registerCustomer(variables: CustomerRegisterVariables): Promise<RegisterCustomerResponse> {
    return this._svc.registerCustomer(variables);
  }
  /** Send a password reset email to the specified user. */
  sendPasswordResetEmail(input: PasswordResetInput): Promise<boolean> {
    return this._svc.sendPasswordResetEmail(input);
  }
  /** Resets all claims for a user by email. */
  claimsReset(uid: string, email: string): Promise<boolean> {
    return this._svc.claimsReset(uid, email);
  }
  /** Sends a welcome email to a contact. */
  triggerContactSendWelcomeEmailEvent(
    input: TriggerContactSendWelcomeEmailEventInput
  ): Promise<boolean> {
    return this._svc.triggerContactSendWelcomeEmailEvent(input);
  }
  /** Sends a welcome email to a customer. */
  triggerCustomerSendWelcomeEmailEvent(
    input: TriggerCustomerSendWelcomeEmailEventInput
  ): Promise<boolean> {
    return this._svc.triggerCustomerSendWelcomeEmailEvent(input);
  }
  /**
   * Fetches one admin user preference.
   * @param id Preference id
   */
  getAdminUserPreference(id: string): Promise<AdminUserPreference> { return this._svc.getAdminUserPreference(id); }
  /**
   * Lists admin user preferences, a page at a time.
   * @param input Search input
   */
  getAdminUserPreferences(input?: AdminUserPreferenceSearchInput): Promise<AdminUserPreferenceResponse> { return this._svc.getAdminUserPreferences(input); }
  /**
   * Creates an admin user preference.
   * @param input Preference input data
   */
  createAdminUserPreference(input: AdminUserPreferenceCreateInput): Promise<AdminUserPreference> { return this._svc.createAdminUserPreference(input); }
  /**
   * Updates an admin user preference.
   * @param variables Variables of the `adminUserPreferenceUpdate` operation
   */
  updateAdminUserPreference(variables: AdminUserPreferenceUpdateVariables): Promise<AdminUserPreference> { return this._svc.updateAdminUserPreference(variables); }
  /**
   * Deletes an admin user preference.
   * @param id Preference id
   */
  deleteAdminUserPreference(id: string): Promise<boolean> { return this._svc.deleteAdminUserPreference(id); }
  /**
   * Resets the multi-factor authentication of an admin user.
   * @param email Email address of the admin user
   */
  resetAdminUserMfa(email: string): Promise<boolean> { return this._svc.resetAdminUserMfa(email); }
  /**
   * Deletes several contacts. Contacts that could not be deleted are in `failures`.
   * @param ids Contact ids
   */
  deleteContacts(ids: number[]): Promise<ContactBulkDeleteResponse> { return this._svc.deleteContacts(ids); }
}
