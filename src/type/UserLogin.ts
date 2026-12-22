import { LoginMethod } from '../enum/LoginMethod';
/**
 Object class for UserLogin
 */
export interface UserLogin {
  /** Date and time of the login */
  loggedInAt: string;
  /** How the user logged in */
  method: LoginMethod;
}
