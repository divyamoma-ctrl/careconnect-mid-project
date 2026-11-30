import type { AuthMode } from "../type/auth.type";

export interface AuthState {
  authDialog: boolean;
  // authMode: "LOGIN" | "SIGNUP" --->(defined type in Auth.type.ts)
  authMode: AuthMode;
  isLoading: boolean;
  isAuthChecking: boolean;
  isError: string | null;
  isAuthenticate: boolean;
  role: UserRole | null;
  // user: any | null;
  user: PlainUser | null;
}


//isAuthenticate: false → We haven't confirmed authentication yet.
//isAuthChecking: true → We are waiting for Appwrite to check the session.




export interface PlainUser {
  $id: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
  role: "admin" | "user" | "program_coordinator"| "volunteer";
}



export type UserRole =
  | "admin"
  | "program_coordinator"
  | "user"
  | "volunteer"
