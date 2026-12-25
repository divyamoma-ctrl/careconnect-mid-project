import { Query } from "appwrite";
import { tabledb } from "../../../lib/AppwriteClient";
import type { AdminUser } from "../../../types/interface/userManagement.interface";

// export const getAdminUsersfns = async (params: {
//   page: number;
//   limit: number;
//   search?: string
// }) => {
//   try {
//     const response = await tabledb.listRows({
//       databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
//       tableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID,
//       queries: [
//         Query.notEqual("role", "admin"),
//         Query.limit(params.limit),
//         Query.offset((params.page - 1) * params.limit),
//       ],
//     });

//     const users: AdminUser[] = response.rows.map((row: any) => ({
//       $id: row.$id,
//       name: row.name,
//       email: row.email,
//       phone: row.phone,
//       role: row.role,
//       status: row.status,
//     }));

//     return {
//       success: true as const,
//       message: "Users Fetched Successfully",
//       data: users,
//       pagination: {
//         totalItems: response.total,
//         totalPages: Math.ceil(response.total / params.limit),
//         page: params.page,
//         limit: params.limit,
//       },
//     };
//   } catch (error: any) {
//     console.log("Error Coming In Fetch Users", error);

//     return {
//       success: false as const,
//       message: error?.message || "Failed To Fetch Users",
//     };
//   }
// };

// STATUS CHANGE--> TO USR-Admin---ADMIN to USER

export const getAdminUsersfns = async (params: {
  page: number;
  limit: number;
  search?: string;
}) => {
  try {
    const queries = [Query.notEqual("role", "admin")];

    const searchTerm = params.search?.trim();

    if (searchTerm) {
      queries.push(
        Query.or([
          Query.contains("name", searchTerm),
          Query.contains("email", searchTerm),
          Query.contains("phone", searchTerm),
          Query.equal("role", searchTerm),
        ]),
      );
    }

    queries.push(
      Query.limit(params.limit),
      Query.offset((params.page - 1) * params.limit),
    );

    const response = await tabledb.listRows({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID,
      queries: queries,
    });

    const users: AdminUser[] = response.rows.map((row: any) => ({
      $id: row.$id,
      name: row.name,
      email: row.email,
      phone: row.phone,
      role: row.role,
      status: row.status,
    }));

    return {
      success: true as const,
      message: "Users Fetched Successfully",
      data: users,
      pagination: {
        totalItems: response.total,
        totalPages: Math.ceil(response.total / params.limit),
        page: params.page,
        limit: params.limit,
      },
    };
  } catch (error: any) {
    console.log("Error Coming In Fetch Users", error);

    return {
      success: false as const,
      message: error?.message || "Failed To Fetch Users",
    };
  }
};

// Update User Role
export const updateUserRoleFns = async (params: {
  userId: string;
  role: string;
}) => {
  try {
    await tabledb.updateRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID,
      rowId: params.userId,
      data: {
        role: params.role,
      },
    });

    return {
      success: true as const,
      message: "User Role Updated Successfully",
    };
  } catch (error: any) {
    console.log("Error Updating User Role:", error);

    return {
      success: false as const,
      message: error?.message || "Failed To Update User Role",
    };
  }
};

// =========== STATUS CHANGE--- ACTIVE -> INACTIVE ============

export const updateUserStatusFns = async (params: {
  userId: string;
  status: boolean;
}) => {
  try {
    await tabledb.updateRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID,
      rowId: params.userId,
      data: {
        status: params.status,
      },
    });

    return {
      success: true as const,
      message: "User Status Updated Successfully",
    };
  } catch (error: any) {
    console.log("Error Updating User Status:", error);

    return {
      success: false as const,
      message: error?.message || "Failed To Update User Status",
    };
  }
};

// DELETE USER

export const deleteUserFns = async (userId: string) => {
  try {
    await tabledb.deleteRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID,
      rowId: userId,
    });

    return {
      success: true as const,
      message: "User Deleted Successfully",
    };
  } catch (error: any) {
    console.log("Error in Deleting User:", error);
    return {
      success: false as const,
      message: error?.message || "Failed To Delete User",
    };
  }
};



// GET ALL ADMIN USERS FOR NOTIFICATIONS

export const getAllAdminUsersFns = async () => {
  try {
    const response = await tabledb.listRows({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID,
      queries: [
        Query.equal("role", "admin"),
        Query.limit(100),
      ],
    });

    return response.rows.map((row: any) => ({
      $id: row.$id,
      name: row.name,
      email: row.email,
      role: row.role,
    }));
  } catch (error: any) {
    console.log("Error Fetching Admin Users:", error);

    throw error
  }
};