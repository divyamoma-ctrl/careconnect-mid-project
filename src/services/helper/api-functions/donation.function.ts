





import { ID, Query } from "appwrite";

import { account, tabledb } from "../../../lib/AppwriteClient";

import type {
  DonationItem,
  DonationPayload,
} from "../../../types/interface/donation.Interface";


// CREATE DONATION

export const createDonationFns = async (
  payload: DonationPayload,
) => {
  try {
    // Get logged-in user
    const user = await account.get();

    const response = await tabledb.createRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_DONATION_TABLE_ID,
      rowId: ID.unique(),

      data: {
        userId: user.$id,
        donorName: payload.donorName,
        email: payload.email,
        phone: payload.phone,
        city: payload.city,
        state: payload.state,
        pincode: payload.pincode,
        country: payload.country,
        panNumber: payload.panNumber || "",
        amount: String(payload.amount),
        frequency: payload.frequency,
        isAnonymous: payload.isAnonymous,
        paymentStatus: "success",
        paymentId: "",
      },
    });

    return {
      success: true as const,
      message: "Donation Submitted Successfully!",
      data: {
        ...response,
        amount: Number(response.amount),
      } as unknown as DonationItem,
    };
  } catch (error: any) {
    return {
      success: false as const,
      message: error?.message || "Donation Submission Failed",
    };
  }
};


// GET ALL DONATION RECORDS

export const getDonationRecordsFns = async (params: {
  page: number;
  limit: number;
  search?: string;
}) => {
  try {
    const response = await tabledb.listRows({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_DONATION_TABLE_ID,

      queries: [
        Query.orderDesc("$createdAt"),
        Query.limit(params.limit),
        Query.offset((params.page - 1) * params.limit),
        ...(params.search
          ? [Query.contains("donorName", params.search)]
          : []),
      ],
    });

    const donations = response.rows.map((row) => ({
      ...row,
      amount: Number(row.amount),
    })) as unknown as DonationItem[];

    return {
      success: true as const,
      message: "Donation Records Fetched Successfully!",
      data: donations,
      pagination: {
        totalItems: response.total,
        totalPages: Math.ceil(response.total / params.limit),
        page: params.page,
        limit: params.limit,
      },
    };
  } catch (error: any) {
    return {
      success: false as const,
      message: error?.message || "Failed to Fetch Donation Records",
    };
  }
};

// GET LOGGED-IN USER DONATION RECORDS

export const getUserDonationRecordsFns = async (params: {
  page: number;
  limit: number;
}) => {
  try {
    const user = await account.get();

    const response = await tabledb.listRows({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_DONATION_TABLE_ID,

      queries: [
        Query.equal("userId", user.$id),
        Query.orderDesc("$createdAt"),
        Query.limit(params.limit),
        Query.offset((params.page - 1) * params.limit),
      ],
    });

    const donations = response.rows.map((row) => ({
      ...row,
      amount: Number(row.amount),
    })) as unknown as DonationItem[];

    return {
      success: true as const,
      message: "Your Donation Records Fetched Successfully!",
      data: donations,
      pagination: {
        totalItems: response.total,
        totalPages: Math.ceil(response.total / params.limit),
        page: params.page,
        limit: params.limit,
      },
    };
  } catch (error: any) {
    return {
      success: false as const,
      message: error?.message || "Failed to Fetch Your Donations",
    };
  }
};

// UPDATE DONATION PAYMENT STATUS

export const updateDonationStatusFns = async (params: {
  id: string;
  paymentStatus: "pending" | "success" | "failed";
}) => {
  try {
    const response = await tabledb.updateRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_DONATION_TABLE_ID,
      rowId: params.id,
      data: {
        paymentStatus: params.paymentStatus,
      },
    });

    return {
      success: true as const,
      message: "Donation Status Updated Successfully!",
      data: {
        ...response,
        amount: Number(response.amount),
      } as unknown as DonationItem,
    };
  } catch (error: any) {
    return {
      success: false as const,
      message: error?.message || "Failed to Update Donation Status",
    };
  }
};

// DELETE DONATION RECORD

export const deleteDonationFns = async (id: string) => {
  try {
    await tabledb.deleteRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_DONATION_TABLE_ID,
      rowId: id,
    });

    return {
      success: true as const,
      message: "Donation Record Deleted Successfully!",
    };
  } catch (error: any) {
    return {
      success: false as const,
      message: error?.message || "Failed to Delete Donation Record",
    };
  }
};
