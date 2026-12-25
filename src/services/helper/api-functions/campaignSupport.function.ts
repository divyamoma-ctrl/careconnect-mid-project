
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


// // UPDATE CAMPAIGN SUPPORT PAYMENT STATUS

// export const updateCampaignSupportStatusFns = async (params: {
//   id: string;
//   paymentStatus: "pending" | "success" | "failed";
// }) => {
//   try {
//     const response = await tabledb.updateRow({
//       databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
//       tableId: import.meta.env.VITE_APPWRITE_CAMPAIGN_SUPPORT_TABLE_ID,
//       rowId: params.id,
//       data: {
//         paymentStatus: params.paymentStatus,
//       },
//     });

//     return {
//       success: true as const,
//       message: "Payment Status Updated Successfully!",
//       data: response as unknown as CampaignSupport,
//     };
//   } catch (error: any) {
//     return {
//       success: false as const,
//       message: error?.message || "Failed to Update Payment Status",
//     };
//   }
// };



// UPDATE CAMPAIGN SUPPORT PAYMENT STATUS

export const updateCampaignSupportStatusFns = async (params: {
  id: string;
  paymentStatus: "pending" | "success" | "failed";
}) => {
  try {
    // 1. Get existing support record
    const existingRecord = await tabledb.getRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_CAMPAIGN_SUPPORT_TABLE_ID,
      rowId: params.id,
    });

    const amount = Number(existingRecord.amount) || 0;

    // 2. Calculate previous and new contribution
    const previousAmount =
      existingRecord.paymentStatus === "success" ? amount : 0;

    const newAmount =
      params.paymentStatus === "success" ? amount : 0;

    const difference = newAmount - previousAmount;

    // 3. Update campaign raised amount
    if (difference !== 0) {
      await adjustCampaignRaisedAmountFns(
        existingRecord.campaignId,
        difference,
      );
    }

    // 4. Update payment status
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
    const existingRecord = await tabledb.getRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_CAMPAIGN_SUPPORT_TABLE_ID,
      rowId: id,
    });

    // Subtract only if payment was successful
    if (existingRecord.paymentStatus === "success") {
      await adjustCampaignRaisedAmountFns(
        existingRecord.campaignId,
        -(Number(existingRecord.amount) || 0),
      );
    }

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



// UPDATE CAMPAIGN RAISED AMOUNT

export const adjustCampaignRaisedAmountFns = async (
  campaignId: string,
  difference: number,
) => {
  const databaseId = import.meta.env.VITE_APPWRITE_TABLEDB_ID;
  const campaignTableId = import.meta.env.VITE_APPWRITE_CAMPAIGN_TABLE_ID;

  // Get existing campaign
  const campaign = await tabledb.getRow({
    databaseId,
    tableId: campaignTableId,
    rowId: campaignId,
  });

  const currentAmount = Number(campaign.raisedAmount) || 0;

  const updatedAmount = Math.max(
    0,
    currentAmount + difference,
  );

  // Update raised amount
  return await tabledb.updateRow({
    databaseId,
    tableId: campaignTableId,
    rowId: campaignId,
    data: {
      raisedAmount: updatedAmount,
    },
  });
};