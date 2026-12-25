import { ID, Query } from "appwrite";

import { tabledb } from "../../../lib/AppwriteClient";
import type { OpportunityPayload, RoleItem } from "../../../types/interface/volunteerOpportunity.interface";


// CREATE OPPORTUNITIES

export const createOpportunityFns = async (
  data: OpportunityPayload
) => {
  try {
    const response = await tabledb.createRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_OPPORTUNITIES_TABLE_ID,
      rowId: ID.unique(),
      data: data,
    });

    return {
      success: true as const,
      message: "Opportunity Created Successfully!",
      data: response as unknown as RoleItem,
    };

  } catch (error: any) {
    return {
      success: false as const,
      message: error?.message || "Failed to create opportunity",
    };
  }
};


// GET ALL OPPORTUNITIES

export const getOpportunitiesFns = async (params: {
  page: number;
  limit: number;
  search?: string;
}) => {
  try {
    const response = await tabledb.listRows({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_OPPORTUNITIES_TABLE_ID,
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
      message: "Opportunities Fetched Successfully!",
      data: response.rows as unknown as RoleItem[],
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


// GET SINGLE OPPORTUNITY BY ID

export const getOpportunityByIdFns = async (rowId: string) => {
  try {
    const response = await tabledb.getRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_OPPORTUNITIES_TABLE_ID,
      rowId,
    });

    return {
      success: true as const,
      message: "Opportunity Fetched Successfully!",
      data: response as unknown as RoleItem,
    };
  } catch (error: any) {
    return {
      success: false as const,
      message: error?.message || "Failed to fetch opportunity",
    };
  }
};


// UPDATE OPPORTUNITY

export const updateOpportunityFns = async (
  rowId: string,
  data: Partial<OpportunityPayload>,
) => {
  try {
    const response = await tabledb.updateRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_OPPORTUNITIES_TABLE_ID,
      rowId,
      data,
    });

    return {
      success: true,
      message: "Opportunity updated successfully",
      data: response,
    };
  } catch (error) {
    console.log("Update opportunity error:", error);

    return {
      success: false,
      message: "Failed to update opportunity",
    };
  }
};

// DELETE OPPORTUNITY

export const deleteOpportunityFns = async (rowId: string) => {
  try {
    await tabledb.deleteRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_OPPORTUNITIES_TABLE_ID,
      rowId,
    });

    return {
      success: true,
      message: "Opportunity deleted successfully",
    };
  } catch (error) {
    console.log("Delete opportunity error:", error);

    return {
      success: false,
      message: "Failed to delete opportunity",
    };
  }
};




// GET OPPORTUNITY STATISTICS

export const getOpportunityStatsFns = async () => {
  try {
    const databaseId = import.meta.env.VITE_APPWRITE_TABLEDB_ID;
    const tableId = import.meta.env.VITE_APPWRITE_OPPORTUNITIES_TABLE_ID;

    const [total, active, volunteer, career] = await Promise.all([
      tabledb.listRows({
        databaseId,
        tableId,
        queries: [Query.limit(1)],
      }),

      tabledb.listRows({
        databaseId,
        tableId,
        queries: [
          Query.equal("status", true),
          Query.limit(1),
        ],
      }),

      tabledb.listRows({
        databaseId,
        tableId,
        queries: [
          Query.equal("type", "volunteer"),
          Query.limit(1),
        ],
      }),

      tabledb.listRows({
        databaseId,
        tableId,
        queries: [
          Query.equal("type", "career"),
          Query.limit(1),
        ],
      }),
    ]);

    return {
      success: true as const,
      message: "Opportunity statistics fetched successfully",
      data: {
        totalOpportunities: total.total,
        activeOpportunities: active.total,
        volunteerOpportunities: volunteer.total,
        careerOpportunities: career.total,
      },
    };
  } catch (error: any) {
    return {
      success: false as const,
      message: error?.message || "Failed to fetch opportunity statistics",
    };
  }
};