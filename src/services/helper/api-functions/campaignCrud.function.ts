
import { ID, Query } from "appwrite";

import {
  account,
  storage,
  tabledb,
} from "../../../lib/AppwriteClient";

import type { CampaignPayloadType } from "../../validation/campaignDialog.validation";
import type { Campaign } from "../../../types/interface/campaign.interface";

// CREATE CAMPAIGN

export const createCampaignFns = async (
  payload: CampaignPayloadType
) => {
  try {
    await account.get();
    console.log("1. User authenticated");

    let campaignImageUrl = "";

    if (payload.imageurl) {
      const uploadImage = await storage.createFile({
        bucketId: import.meta.env.VITE_APPWRITE_BUCKET_ID,
        fileId: ID.unique(),
        file: payload.imageurl,
      });

      console.log("2. Image uploaded successfully");

      const viewImage = storage.getFileView({
        bucketId: import.meta.env.VITE_APPWRITE_BUCKET_ID,
        fileId: uploadImage.$id,
      });

      campaignImageUrl = viewImage.toString();
    }

    console.log("3. Creating campaign row");

    const response = await tabledb.createRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_CAMPAIGN_TABLE_ID,
      rowId: ID.unique(),
      data: {
        title: payload.title,
        description: payload.description,
        category: payload.category,
        targetAmount: payload.targetAmount,
        raisedAmount: 0,
        status: payload.status,
        imageurl: campaignImageUrl,
      },
    });

    console.log("4. Campaign created successfully");

    return {
      success: true as const,
      message: "Campaign Created Successfully!",
      data: response as unknown as Campaign,
    };
  } catch (error: any) {
    console.log("Campaign Creation Error:", error);
    return {
      success: false as const,
      message: error?.message,
    };
  }
};
// GET ALL CAMPAIGNS
export const getCampaignsFns = async (params: {
  page: number;
  limit: number;
  search?: string;
}) => {
  try {
    const response = await tabledb.listRows({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_CAMPAIGN_TABLE_ID,
      queries: [
        Query.limit(params.limit),
        Query.offset((params.page - 1) * params.limit),
        ...(params.search
          ? [Query.contains("title", params.search)]
          : []),
      ],
    });

    return {
      success: true as const,
      message: "Campaigns Fetched Successfully!",
      data: response.rows as unknown as Campaign[],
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

// STATUS CHANGE

export const campaignStatusChangeFns = async ({
  id,
  status,
}: {
  id: string;
  status: string;
}) => {
  try {
    const response = await tabledb.updateRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_CAMPAIGN_TABLE_ID,
      rowId: id,
      data: {
        status: status,
      },
    });

    return {
      success: true as const,
      message: "Campaign Status Updated Successfully!",
      data: response as unknown as Campaign,
    };
  } catch (error: any) {
    return {
      success: false as const,
      message: error?.message,
    };
  }
};


// DELETE


export const deleteCampaignFns = async (id: string) => {
  try {
    await tabledb.deleteRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_CAMPAIGN_TABLE_ID,
      rowId: id,
    });

    return {
      success: true as const,
      message: "Campaign Deleted Successfully!",
    };
  } catch (error: any) {
    return {
      success: false as const,
      message: error?.message,
    };
  }
};