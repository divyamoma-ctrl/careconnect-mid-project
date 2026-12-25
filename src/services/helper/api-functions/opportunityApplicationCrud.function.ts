








import { ID, Query } from "appwrite";
import type { OpportunityApplicationPayload } from "../../../types/interface/opportunityApplication.interface";
import { tabledb } from "../../../lib/AppwriteClient";


// CREATE OPPORTUNITY APPLICATION

export const createOpportunityApplicationFns = async (
  data: OpportunityApplicationPayload
) => {
  try {
    const response = await tabledb.createRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env
        .VITE_APPWRITE_OPPORTUNITY_APPLICATIONS_TABLE_ID,
      rowId: ID.unique(),
      data: {
        ...data,
        status: "pending",
      },
    });

    return response;
  } catch (error) {
    console.error("Create Opportunity Application Error:", error);
    throw error;
  }
};


// GET OPPORTUNITY APPLICATIONS

export const getOpportunityApplicationsFns = async (
  page: number = 1,
  limit: number = 10
) => {
  try {
    const response = await tabledb.listRows({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env
        .VITE_APPWRITE_OPPORTUNITY_APPLICATIONS_TABLE_ID,
      queries: [
        Query.limit(limit),
        Query.offset((page - 1) * limit),
        Query.orderDesc("$createdAt"),
      ],
    });

    return response;
  } catch (error) {
    console.error("Get Opportunity Applications Error:", error);
    throw error;
  }
};


// UPDATE APPLICATION STATUS

export const updateOpportunityApplicationStatusFns = async (
  rowId: string,
  status: "pending" | "reviewed" | "accepted" | "rejected"
) => {
  try {
    const response = await tabledb.updateRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env
        .VITE_APPWRITE_OPPORTUNITY_APPLICATIONS_TABLE_ID,
      rowId,
      data: {
        status,
      },
    });

    return response;
  } catch (error) {
    console.error("Update Opportunity Application Error:", error);
    throw error;
  }
};


// DELETE OPPORTUNITY APPLICATION

export const deleteOpportunityApplicationFns = async (
  rowId: string
) => {
  try {
    const response = await tabledb.deleteRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env
        .VITE_APPWRITE_OPPORTUNITY_APPLICATIONS_TABLE_ID,
      rowId,
    });

    return response;
  } catch (error) {
    console.error("Delete Opportunity Application Error:", error);
    throw error;
  }
};
