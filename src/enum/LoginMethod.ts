/**
 * @enum LoginMethod
 How a user logged in: with a password, through a login link created by staff, on registration, through single sign-on, or a login imported from the identity provider before tracking started
 */
export enum LoginMethod {
  PASSWORD = "PASSWORD",
  MAGIC_TOKEN = "MAGIC_TOKEN",
  REGISTRATION = "REGISTRATION",
  SSO = "SSO",
  BACKFILL = "BACKFILL",
}
