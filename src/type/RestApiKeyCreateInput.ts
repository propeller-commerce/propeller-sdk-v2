/**
 Input object for RestApiKeyCreateInput
 */
export interface RestApiKeyCreateInput {
  /** Name for the API key */
  name: string;
  /** Whether the API key is active */
  active: boolean;
  /** If true, the client secret is returned only in this creation response and can never be retrieved again. Cannot be changed after creation. */
  retrievableOnCreationOnly?: boolean;
}
