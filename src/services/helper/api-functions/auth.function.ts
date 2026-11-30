// import { ID, } from "appwrite";
// import { account, tabledb } from "../../../lib/AppwriteClient";
// import type { SignupPayload } from "../../../types/interface/signup.interface";
// import type { LoginPayload } from "../../../types/interface/login.interface";
// import type { PlainUser } from "../../../types/interface/auth.interface";



// export const toPlainUser = (row: any): PlainUser => ({
//   $id: row.$id,
//   name: row.name,
//   email: row.email,
//   phone: row.phone,
//   password: row.password,
//   role: row.role,
// });

// // ====================== REGISTER FUNCTION ===================

// export const registerUserFns = async (payload: SignupPayload) => {
//   try {
//     console.log("signup payload", payload);
//     const user_auth_create = await account.create({
//       userId: ID.unique(),
//       name: payload.name,
//       email: payload.email,

//       password: payload.password,
//     });
//     console.log("User Auth Create:", user_auth_create);

//     // const response =
//      await tabledb.createRow({
//       databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
//       tableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID,
//       rowId: user_auth_create.$id,
//       data: {
//         name: payload.name,
//         email: payload.email,
//         phone: payload.phone,
//         password: payload.password,
//         role: "user",
//       },
//     });
//     return {
//       success: true,
//       message: "User Registered Successfully",
//       // data: response,
//       data: {
//         name: payload.name,
//         email: payload.email,
//         phone: payload.phone,
//         role: "user",
//       },
//     };
//   } catch (error: any) {
//     console.log("error:---", error.message);
//     return {
//       success: false,
//       message: error?.message,
//     };
//   }
// };



// // ====================== LOGIN FUNCTION ===================

// // export const loginUserFns = async (payload: LoginPayload) => {
// //   try {
// //     console.log("loginpayload", payload);

// //     const findUser = await tabledb.listRows({
// //       databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
// //       tableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID,
// //       queries: [Query.equal("email", payload.email)],
// //     });
// //     console.log("Find User:", findUser);
// //     // findUser basically find the from existing all rows with the help of listRows.
// //     // Queries: query.equal find the paarticular  column or key of the table row, here we are trying the find the email with the existing registered email, then only the user will be logged in.

// //     if (findUser.rows.length > 0) {
// //       await account.createEmailPasswordSession({
// //         email: payload.email,
// //         password: payload.password,
// //       });

// //       return {
// //         success: true,
// //         message: "Logged in Successfully",
// //         data: findUser?.rows?.[0],
// //       };
// //     } else {
// //       return {
// //         success: false,
// //         message: "User Not Found!!",
// //         // data: response
// //       };
// //     }
// //   } catch (error: any) {
// //     console.log("error:---", error.message);
// //     return {
// //       success: false,
// //       message: error?.message,
// //     };
// //   }
// // };

// export const loginUserFns = async (payload: LoginPayload) => {
//   try {
//     // 1. Authenticate user
//     await account.createEmailPasswordSession({
//       email: payload.email,
//       password: payload.password,
//     });

//     // 2. Get authenticated user
//     const authUser = await account.get();

//     // 3. Fetch user profile from Appwrite
//     const profile = await tabledb.getRow({
//       databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
//       tableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID,
//       rowId: authUser.$id,
//     });

//     // 4. Check user status --- When admin change the status active to inactive -- the the user account should be suspended.
//     if (profile.status === false) {

//       // Delete the current session
//       await account.deleteSession({
//         sessionId: "current",
//       });

//       return {
//         success: false,
//         message:
//           "Access Denied! Your account has been suspended by the administrator.",
//       };
//     }

//     // 5. Allow active users to log in
//     return {
//       success: true,
//       message: "Logged in Successfully",
//       data: toPlainUser(profile),
//     };

//   } catch (error: any) {
//     console.log("error:---", error.message);

//     return {
//       success: false,
//       message: error?.message || "Login Failed",
//     };
//   }
// };



// // ====================== LOGOUT FUNCTION ===================

// export const logoutUserFns = async () => {
//   try {
//     const response = await account.deleteSession({
//       sessionId: "current",
//     });
//     console.log("Logout response:", response);

//     return {
//       success: true,
//       message: "Logged Out Successfully",
//       data: response,
//     };
//   } catch (error: any) {
//     console.log("Logout error:", error.message);

//     return {
//       success: false,
//       message: error?.message || "Logout Failed",
//     };
//   }
// };





import { ID } from "appwrite";

import { account, tabledb } from "../../../lib/AppwriteClient";

import type { SignupPayload } from "../../../types/interface/signup.interface";
import type { LoginPayload } from "../../../types/interface/login.interface";
import type { PlainUser } from "../../../types/interface/auth.interface";

// CONVERT APPWRITE ROW TO PLAIN USER
export const toPlainUser = (row: any): PlainUser => ({
  $id: row.$id,
  name: row.name,
  email: row.email,
  phone: row.phone,
  role: row.role,
});

// ====================== REGISTER FUNCTION ===================

export const registerUserFns = async (payload: SignupPayload) => {
  try {
    // 1. Create user in Appwrite Authentication
    const userAuthCreate = await account.create({
      userId: ID.unique(),
      name: payload.name,
      email: payload.email,
      password: payload.password,
    });

    // 2. Create user profile in TableDB
    await tabledb.createRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID,
      rowId: userAuthCreate.$id,
      data: {
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        role: "user",
        status: true,
      },
    });

    return {
      success: true,
      message: "User Registered Successfully",
      data: {
        $id: userAuthCreate.$id,
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        role: "user",
      },
    };

  } catch (error: any) {
    console.log("Registration error:", error.message);

    return {
      success: false,
      message: error?.message || "Registration Failed",
    };
  }
};

// ====================== LOGIN FUNCTION ===================

export const loginUserFns = async (payload: LoginPayload) => {
  try {
    // 1. Authenticate user
    await account.createEmailPasswordSession({
      email: payload.email,
      password: payload.password,
    });

    // 2. Get authenticated user
    const authUser = await account.get();

    // 3. Fetch user profile from TableDB
    const profile = await tabledb.getRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID,
      rowId: authUser.$id,
    });

    // 4. Check account status
    if (profile.status === false) {
      await account.deleteSession({
        sessionId: "current",
      });

      return {
        success: false,
        message:
          "Access Denied! Your account has been suspended by the administrator.",
      };
    }

    // 5. Return user profile
    return {
      success: true,
      message: "Logged in Successfully",
      data: toPlainUser(profile),
    };

  } catch (error: any) {
    console.log("Login error:", error.message);

    return {
      success: false,
      message: error?.message || "Login Failed",
    };
  }
};

// ====================== LOGOUT FUNCTION ===================

export const logoutUserFns = async () => {
  try {
    await account.deleteSession({
      sessionId: "current",
    });

    return {
      success: true,
      message: "Logged Out Successfully",
    };

  } catch (error: any) {
    console.log("Logout error:", error.message);

    return {
      success: false,
      message: error?.message || "Logout Failed",
    };
  }
};
