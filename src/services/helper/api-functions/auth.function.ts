import { ID, } from "appwrite";
import { account, tabledb } from "../../../lib/AppwriteClient";
import type { SignupPayload } from "../../../types/interface/signup.interface";
import type { LoginPayload } from "../../../types/interface/login.interface";
import type { PlainUser } from "../../../types/interface/auth.interface";



export const toPlainUser = (row: any): PlainUser => ({
  $id: row.$id,
  name: row.name,
  email: row.email,
  phone: row.phone,
  password: row.password,
  role: row.role,
});

// ====================== REGISTER FUNCTION ===================

export const registerUserFns = async (payload: SignupPayload) => {
  try {
    console.log("signup payload", payload);
    const user_auth_create = await account.create({
      userId: ID.unique(),
      name: payload.name,
      email: payload.email,

      password: payload.password,
    });
    console.log("User Auth Create:", user_auth_create);

    // const response =
     await tabledb.createRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID,
      rowId: user_auth_create.$id,
      data: {
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        password: payload.password,
        role: "user",
      },
    });
    return {
      success: true,
      message: "User Registered Successfully",
      // data: response,
      data: {
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        role: "user",
      },
    };
  } catch (error: any) {
    console.log("error:---", error.message);
    return {
      success: false,
      message: error?.message,
    };
  }
};



// ====================== LOGIN FUNCTION ===================

// export const loginUserFns = async (payload: LoginPayload) => {
//   try {
//     console.log("loginpayload", payload);

//     const findUser = await tabledb.listRows({
//       databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
//       tableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID,
//       queries: [Query.equal("email", payload.email)],
//     });
//     console.log("Find User:", findUser);
//     // findUser basically find the from existing all rows with the help of listRows.
//     // Queries: query.equal find the paarticular  column or key of the table row, here we are trying the find the email with the existing registered email, then only the user will be logged in.

//     if (findUser.rows.length > 0) {
//       await account.createEmailPasswordSession({
//         email: payload.email,
//         password: payload.password,
//       });

//       return {
//         success: true,
//         message: "Logged in Successfully",
//         data: findUser?.rows?.[0],
//       };
//     } else {
//       return {
//         success: false,
//         message: "User Not Found!!",
//         // data: response
//       };
//     }
//   } catch (error: any) {
//     console.log("error:---", error.message);
//     return {
//       success: false,
//       message: error?.message,
//     };
//   }
// };

export const loginUserFns = async (payload: LoginPayload) => {
  try {
    // 1. Authenticate first (Appwrite checks email + password)
    await account.createEmailPasswordSession({
      email: payload.email,
      password: payload.password,
    });

    // 2. Get the logged-in auth user
    const authUser = await account.get();

    // 3. Load that user's profile row (row id = auth user id, set at registration)
    const profile = await tabledb.getRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID,
      rowId: authUser.$id,
    });

    return {
      success: true,
      message: "Logged in Successfully",
      data: toPlainUser(profile), // ✅ plain object, no toString, no password
    };
  } catch (error: any) {
    console.log("error:---", error.message);
    return {
      success: false,
      message: error?.message || "Login Failed",
    };
  }
};




// ====================== LOGOUT FUNCTION ===================

export const logoutUserFns = async () => {
  try {
    const response = await account.deleteSession({
      sessionId: "current",
    });
    console.log("Logout response:", response);

    return {
      success: true,
      message: "Logged Out Successfully",
      data: response,
    };
  } catch (error: any) {
    console.log("Logout error:", error.message);

    return {
      success: false,
      message: error?.message || "Logout Failed",
    };
  }
};
