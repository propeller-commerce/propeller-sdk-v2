/**
 Mailjet API credentials, stored in the per-tenant secret config.
 */
export interface TenantMailjetInput {
  /** Mailjet API key. 32 hexadecimal characters. */
  key: string;
  /** Mailjet API secret. 32 hexadecimal characters. */
  secret: string;
}
