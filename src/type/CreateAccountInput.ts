/**
 Input object for CreateAccountInput
 */
export interface CreateAccountInput {
  /** Optionally provide a custom password */
  password?: string;
  /** Notes to store on the user while creating the account. Omit to keep the current notes. */
  notes?: string;
}
