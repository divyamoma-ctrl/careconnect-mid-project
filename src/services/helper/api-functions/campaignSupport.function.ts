
import { ID, Query } from "appwrite";

import {
  account,
  tabledb,
} from "../../../lib/AppwriteClient";
import type { CampaignSupport, CampaignSupportPayload } from "../../../types/interface/campaignSupport.Interface";



// CREATE CAMPAIGN SUPPORT


export const createCampaignSupportFns = async (
  payload: CampaignSupportPayload
) => {
  try {
    // Get logged-in user
    const user = await account.get();

    const response = await tabledb.createRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_CAMPAIGN_SUPPORT_TABLE_ID,
      rowId: ID.unique(),

      data: {
        campaignId: payload.campaignId,
        userId: user.$id,
        donorName: payload.donorName,
        email: payload.email,
        phone: payload.phone,
        amount: payload.amount,
        message: payload.message || "",
        paymentStatus: "pending",
      },
    });

    return {
      success: true as const,
      message: "Campaign Support Submitted Successfully!",
      data: response as unknown as CampaignSupport,
    };
  } catch (error: any) {
    return {
      success: false as const,
      message: error?.message || "Campaign Support Submission Failed",
    };
  }
};


// GET CAMPAIGN SUPPORT RECORDS
export const getCampaignSupportRecordsFns = async (params: {
  page: number;
  limit: number;
  search?: string;
}) => {
  try {
    const response = await tabledb.listRows({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_CAMPAIGN_SUPPORT_TABLE_ID,
      // queries: [
      //   Query.limit(params.limit),
      //   Query.offset((params.page - 1) * params.limit),
      //   ...(params.search
      //     ? [Query.contains("donorName", params.search)]
      //     : []),
      // ],

      queries: [
  Query.orderDesc("$createdAt"),
  Query.limit(params.limit),
  Query.offset((params.page - 1) * params.limit),
  ...(params.search
    ? [Query.contains("donorName", params.search)]
    : []),
],
    });

    return {
      success: true as const,
      message: "Campaign Support Records Fetched Successfully!",
      data: response.rows as unknown as CampaignSupport[],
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
      message: error?.message,
    };
  }
};


// UPDATE CAMPAIGN SUPPORT PAYMENT STATUS

export const updateCampaignSupportStatusFns = async (params: {
  id: string;
  paymentStatus: "pending" | "success" | "failed";
}) => {
  try {
    const response = await tabledb.updateRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_CAMPAIGN_SUPPORT_TABLE_ID,
      rowId: params.id,
      data: {
        paymentStatus: params.paymentStatus,
      },
    });

    return {
      success: true as const,
      message: "Payment Status Updated Successfully!",
      data: response as unknown as CampaignSupport,
    };
  } catch (error: any) {
    return {
      success: false as const,
      message: error?.message || "Failed to Update Payment Status",
    };
  }
};


// DELETE CAMPAIGN SUPPORT RECORD

export const deleteCampaignSupportFns = async (id: string) => {
  try {
    await tabledb.deleteRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_CAMPAIGN_SUPPORT_TABLE_ID,
      rowId: id,
    });

    return {
      success: true as const,
      message: "Campaign Support Record Deleted Successfully!",
    };
  } catch (error: any) {
    return {
      success: false as const,
      message: error?.message || "Failed to Delete Campaign Support Record",
    };
  }
};