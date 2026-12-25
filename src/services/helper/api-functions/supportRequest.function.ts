




// import { ID, Query } from "appwrite";

// import type {
//   SupportRequest,
//   SupportRequestAttachment,
//   SupportRequestPayload,
//   SupportRequestsResult,
//   UpdateSupportRequestPayload,
// } from "../../../types/interface/supportRequest.interface";

// import { storage, tabledb } from "../../../lib/AppwriteClient";

// // CONVERT APPWRITE RESPONSE INTO A PLAIN OBJECT
// const toPlainSupportRequest = (
//   row: SupportRequest,
// ): SupportRequest => {
//   return {
//     $id: row.$id,
//     $createdAt: row.$createdAt,
//     $updatedAt: row.$updatedAt,

//     userId: row.userId,
//     requestFor: row.requestFor,
//     beneficiaryName: row.beneficiaryName,
//     beneficiaryPhone: row.beneficiaryPhone,

//     supportType: row.supportType,
//     category: row.category,
//     subject: row.subject,
//     message: row.message,
//     location: row.location,

//     priority: row.priority,
//     status: row.status,

//     assignedVolunteerId: row.assignedVolunteerId,
//     assignedBy: row.assignedBy,

//     adminNotes: row.adminNotes,
//     resolutionNotes: row.resolutionNotes,
//     publicUpdate: row.publicUpdate,
//    attachments: row.attachments
//   ? typeof row.attachments === "string"
//     ? JSON.parse(row.attachments)
//     : row.attachments
//   : [],
//   };
// };

// // CREATE SUPPORT REQUEST
// export const createSupportRequest = async (
//   data: SupportRequestPayload,
// ): Promise<SupportRequest> => {
//   try {
//     const response = await tabledb.createRow({
//       databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
//       tableId: import.meta.env.VITE_APPWRITE_SUPPORT_REQUESTS_TABLE_ID,
//       rowId: ID.unique(),
//       data: {
//         ...data,
//         priority: "medium",
//         status: "submitted",
//         assignedVolunteerId: null,
//         assignedBy: null,
//         adminNotes: null,
//         resolutionNotes: null,
//         attachments: JSON.stringify(data.attachments ?? []),
//       },
//     });

//     return toPlainSupportRequest(
//       response as unknown as SupportRequest,
//     );
//   } catch (error) {
//     console.error("Error creating support request:", error);
//     throw error;
//   }
// };

// // GET ALL SUPPORT REQUESTS (ADMIN / COORDINATOR)

// export const getSupportRequests = async (
//   page: number = 1,
//   limit: number = 10,
// ): Promise<SupportRequestsResult> => {
//   try {
//     const response = await tabledb.listRows({
//       databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
//       tableId: import.meta.env.VITE_APPWRITE_SUPPORT_REQUESTS_TABLE_ID,
//       queries: [
//         Query.orderDesc("$createdAt"),
//         Query.limit(limit),
//         Query.offset((page - 1) * limit),
//       ],
//     });

//     return {
//       requests: response.rows.map((row) =>
//         toPlainSupportRequest(row as unknown as SupportRequest),
//       ),
//       total: response.total,
//     };
//   } catch (error) {
//     console.error("Error fetching support requests:", error);
//     throw error;
//   }
// };
// // GET LOGGED-IN USER'S SUPPORT REQUESTS
// export const getUserSupportRequests = async (
//   userId: string,
//   page: number = 1,
//   limit: number = 10,
// ): Promise<SupportRequest[]> => {
//   try {
//     const response = await tabledb.listRows({
//       databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
//       tableId: import.meta.env.VITE_APPWRITE_SUPPORT_REQUESTS_TABLE_ID,
//       queries: [
//         Query.equal("userId", userId),
//         Query.orderDesc("$createdAt"),
//         Query.limit(limit),
//         Query.offset((page - 1) * limit),
//       ],
//     });

//     return response.rows.map((row) =>
//       toPlainSupportRequest(row as unknown as SupportRequest),
//     );
//   } catch (error) {
//     console.error("Error fetching user's support requests:", error);
//     throw error;
//   }
// };

// // GET SINGLE SUPPORT REQUEST
// export const getSupportRequestById = async (
//   id: string,
// ): Promise<SupportRequest> => {
//   try {
//     const response = await tabledb.getRow({
//       databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
//       tableId: import.meta.env.VITE_APPWRITE_SUPPORT_REQUESTS_TABLE_ID,
//       rowId: id,
//     });

//     return toPlainSupportRequest(
//       response as unknown as SupportRequest,
//     );
//   } catch (error) {
//     console.error("Error fetching support request:", error);
//     throw error;
//   }
// };

// // UPDATE SUPPORT REQUEST
// export const updateSupportRequest = async (
//   id: string,
//   data: UpdateSupportRequestPayload,
// ): Promise<SupportRequest> => {
//   try {
//     const updateData = {
//       ...data,
//       ...(data.attachments !== undefined && {
//         attachments: JSON.stringify(data.attachments),
//       }),
//     };

//     const response = await tabledb.updateRow({
//       databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
//       tableId: import.meta.env.VITE_APPWRITE_SUPPORT_REQUESTS_TABLE_ID,
//       rowId: id,
//       data: updateData,
//     });

//     return toPlainSupportRequest(
//       response as unknown as SupportRequest,
//     );
//   } catch (error) {
//     console.error("Error updating support request:", error);
//     throw error;
//   }
// };

// // DELETE SUPPORT REQUEST
// export const deleteSupportRequest = async (
//   id: string,
// ): Promise<void> => {
//   try {
//     await tabledb.deleteRow({
//       databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
//       tableId: import.meta.env.VITE_APPWRITE_SUPPORT_REQUESTS_TABLE_ID,
//       rowId: id,
//     });
//   } catch (error) {
//     console.error("Error deleting support request:", error);
//     throw error;
//   }
// };






// // UPLOAD SUPPORT REQUEST DOCUMENT
// export const uploadSupportDocument = async (
//   file: File,
// ): Promise<SupportRequestAttachment> => {
//   try {
//     const response = await storage.createFile({
//       bucketId: import.meta.env.VITE_APPWRITE_BUCKET_ID,
//       fileId: ID.unique(),
//       file,
//     });

//     return {
//       fileId: response.$id,
//       fileName: response.name,
//       mimeType: file.type,
//       size: file.size,
//     };
//   } catch (error) {
//     console.error("Error uploading support document:", error);
//     throw error;
//   }
// };


// // DELETE SUPPORT REQUEST DOCUMENT
// export const deleteSupportDocument = async (
//   fileId: string,
// ): Promise<void> => {
//   try {
//     await storage.deleteFile({
//       bucketId: import.meta.env.VITE_APPWRITE_BUCKET_ID,
//       fileId,
//     });
//   } catch (error) {
//     console.error("Error deleting support document:", error);
//     throw error;
//   }
// };


// // GET SUPPORT DOCUMENT VIEW URL
// export const getSupportDocumentView = (
//   fileId: string,
// ): string => {
//   return storage.getFileView({
//     bucketId: import.meta.env.VITE_APPWRITE_BUCKET_ID,
//     fileId,
//   }).toString();
// };








import { ID, Query } from "appwrite";

import type {
  SupportRequest,
  SupportRequestAttachment,
  SupportRequestPayload,
  SupportRequestsResult,
  UpdateSupportRequestPayload,
} from "../../../types/interface/supportRequest.interface";

import { storage, tabledb } from "../../../lib/AppwriteClient";
import type { SupportRequestActivity, SupportRequestActivityPayload } from "../../../types/interface/supportRequestActivity.interface";
import { createNotificationFns } from "./notification.function";

// CONVERT APPWRITE RESPONSE INTO A PLAIN OBJECT
const toPlainSupportRequest = (
  row: SupportRequest,
): SupportRequest => {
  return {
    $id: row.$id,
    $createdAt: row.$createdAt,
    $updatedAt: row.$updatedAt,

    userId: row.userId,
    requestFor: row.requestFor,
    beneficiaryName: row.beneficiaryName,
    beneficiaryPhone: row.beneficiaryPhone,

    supportType: row.supportType,
    category: row.category,
    subject: row.subject,
    message: row.message,
    location: row.location,

    priority: row.priority,
    status: row.status,

    assignedVolunteerId: row.assignedVolunteerId,
    assignedBy: row.assignedBy,

    adminNotes: row.adminNotes,
    resolutionNotes: row.resolutionNotes,
    publicUpdate: row.publicUpdate,

    attachments: row.attachments
      ? typeof row.attachments === "string"
        ? JSON.parse(row.attachments)
        : row.attachments
      : [],

      relationship: row.relationship,
  };
};

// DELETE MULTIPLE SUPPORT DOCUMENTS
const deleteSupportDocuments = async (
  attachments: SupportRequestAttachment[],
): Promise<void> => {
  for (const attachment of attachments) {
    try {
      await deleteSupportDocument(attachment.fileId);
    } catch (error) {
      console.error(
        `Unable to delete support document ${attachment.fileId}:`,
        error,
      );
    }
  }
};

// CREATE SUPPORT REQUEST
export const createSupportRequest = async (
  data: SupportRequestPayload,
): Promise<SupportRequest> => {
  try {
    const response = await tabledb.createRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_SUPPORT_REQUESTS_TABLE_ID,
      rowId: ID.unique(),
      data: {
        ...data,
        priority: "medium",
        status: "submitted",
        assignedVolunteerId: null,
        assignedBy: null,
        adminNotes: null,
        resolutionNotes: null,
        attachments: JSON.stringify(data.attachments ?? []),
      },
    });

    return toPlainSupportRequest(
      response as unknown as SupportRequest,
    );
  } catch (error) {
    console.error("Error creating support request:", error);
    throw error;
  }
};

// GET ALL SUPPORT REQUESTS (ADMIN / COORDINATOR)
export const getSupportRequests = async (
  page: number = 1,
  limit: number = 10,
): Promise<SupportRequestsResult> => {
  try {
    const response = await tabledb.listRows({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_SUPPORT_REQUESTS_TABLE_ID,
      queries: [
        Query.orderDesc("$createdAt"),
        Query.limit(limit),
        Query.offset((page - 1) * limit),
      ],
    });

    return {
      requests: response.rows.map((row) =>
        toPlainSupportRequest(row as unknown as SupportRequest),
      ),
      total: response.total,
    };
  } catch (error) {
    console.error("Error fetching support requests:", error);
    throw error;
  }
};

// GET LOGGED-IN USER'S SUPPORT REQUESTS
export const getUserSupportRequests = async (
  userId: string,
  page: number = 1,
  limit: number = 10,
): Promise<SupportRequest[]> => {
  try {
    const response = await tabledb.listRows({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_SUPPORT_REQUESTS_TABLE_ID,
      queries: [
        Query.equal("userId", userId),
        Query.orderDesc("$createdAt"),
        Query.limit(limit),
        Query.offset((page - 1) * limit),
      ],
    });

    return response.rows.map((row) =>
      toPlainSupportRequest(row as unknown as SupportRequest),
    );
  } catch (error) {
    console.error("Error fetching user's support requests:", error);
    throw error;
  }
};

// GET SINGLE SUPPORT REQUEST
export const getSupportRequestById = async (
  id: string,
): Promise<SupportRequest> => {
  try {
    const response = await tabledb.getRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_SUPPORT_REQUESTS_TABLE_ID,
      rowId: id,
    });

    return toPlainSupportRequest(
      response as unknown as SupportRequest,
    );
  } catch (error) {
    console.error("Error fetching support request:", error);
    throw error;
  }
};

// // UPDATE SUPPORT REQUEST





// export const updateSupportRequest = async (
//   id: string,
//   data: UpdateSupportRequestPayload,
// ): Promise<SupportRequest> => {
//   try {
//     // GET EXISTING REQUEST WHEN STATUS OR ATTACHMENTS CHANGE
//     let existingRequest: SupportRequest | null = null;

//     if (
//       data.attachments !== undefined ||
//       data.status !== undefined
//     ) {
//       existingRequest = await getSupportRequestById(id);
//     }

//     const oldAttachments = existingRequest?.attachments ?? [];

//     const updateData = {
//       ...data,
//       ...(data.attachments !== undefined && {
//         attachments: JSON.stringify(data.attachments),
//       }),
//     };

//     // UPDATE SUPPORT REQUEST
//     const response = await tabledb.updateRow({
//       databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
//       tableId: import.meta.env.VITE_APPWRITE_SUPPORT_REQUESTS_TABLE_ID,
//       rowId: id,
//       data: updateData,
//     });

//     const updatedRequest = toPlainSupportRequest(
//       response as unknown as SupportRequest,
//     );

//     // DELETE REMOVED ATTACHMENTS
//     if (data.attachments !== undefined) {
//       const newFileIds = data.attachments.map(
//         (attachment) => attachment.fileId,
//       );

//       const removedAttachments = oldAttachments.filter(
//         (attachment) => !newFileIds.includes(attachment.fileId),
//       );

//       await deleteSupportDocuments(removedAttachments);
//     }

//     // CREATE NOTIFICATION ONLY WHEN STATUS CHANGES
//     if (
//       existingRequest &&
//       existingRequest.status !== updatedRequest.status &&
//       updatedRequest.userId
//     ) {
//       const formattedStatus = updatedRequest.status
//         .replace(/_/g, " ")
//         .replace(/\b\w/g, (letter) => letter.toUpperCase());

//       const notificationMessage =
//         updatedRequest.publicUpdate?.trim() ||
//         `Your support request status has been updated to ${formattedStatus}.`;

//       try {
//         await createNotificationFns({
//           userId: updatedRequest.userId,
//           requestId: updatedRequest.$id,
//           title: "Support Request Status Updated",
//           message: notificationMessage,
//           type: "support_request_status",
//           isRead: false,
//         });
//       } catch (notificationError) {
//         // NOTIFICATION FAILURE SHOULD NOT FAIL THE REQUEST UPDATE
//         console.error(
//           "Support request updated, but notification creation failed:",
//           notificationError,
//         );
//       }
//     }

//     return updatedRequest;

//   } catch (error) {
//     console.error("Error updating support request:", error);
//     throw error;
//   }
// };



export const updateSupportRequest = async (
  id: string,
  data: UpdateSupportRequestPayload,
): Promise<SupportRequest> => {
  try {
    let existingRequest: SupportRequest | null = null;

    if (
      data.attachments !== undefined ||
      data.status !== undefined
    ) {
      existingRequest = await getSupportRequestById(id);
    }

    const oldAttachments = existingRequest?.attachments ?? [];

    const updateData = {
      ...data,
      ...(data.attachments !== undefined && {
        attachments: JSON.stringify(data.attachments),
      }),
    };

    const response = await tabledb.updateRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_SUPPORT_REQUESTS_TABLE_ID,
      rowId: id,
      data: updateData,
    });

    const updatedRequest = toPlainSupportRequest(
      response as unknown as SupportRequest,
    );

    // DEBUG LOGS
    console.log("OLD STATUS:", existingRequest?.status);
    console.log("NEW STATUS:", updatedRequest.status);
    console.log("USER ID:", updatedRequest.userId);

    // DELETE REMOVED ATTACHMENTS
    if (data.attachments !== undefined) {
      const newFileIds = data.attachments.map(
        (attachment) => attachment.fileId,
      );

      const removedAttachments = oldAttachments.filter(
        (attachment) => !newFileIds.includes(attachment.fileId),
      );

      await deleteSupportDocuments(removedAttachments);
    }

    // CREATE NOTIFICATION
    if (
      existingRequest &&
      existingRequest.status !== updatedRequest.status &&
      updatedRequest.userId
    ) {
      console.log("NOTIFICATION CONDITION PASSED");

      const formattedStatus = updatedRequest.status
        .replace(/_/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase());

      const notificationMessage =
        updatedRequest.publicUpdate?.trim() ||
        `Your support request status has been updated to ${formattedStatus}.`;

      try {
        await createNotificationFns({
          userId: updatedRequest.userId,
          requestId: updatedRequest.$id,
          title: "Support Request Status Updated",
          message: notificationMessage,
          type: "support_request_status",
          isRead: false,
        });

        console.log("NOTIFICATION CREATED SUCCESSFULLY");
      } catch (notificationError) {
        console.error("NOTIFICATION CREATION FAILED:", notificationError);
      }
    }

    return updatedRequest;
  } catch (error) {
    console.error("Error updating support request:", error);
    throw error;
  }
};



// DELETE SUPPORT REQUEST
export const deleteSupportRequest = async (
  id: string,
): Promise<void> => {
  try {
    // FIRST GET THE REQUEST AND ITS ATTACHMENTS
    const existingRequest = await getSupportRequestById(id);

    // DELETE THE REQUEST ROW
    await tabledb.deleteRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_SUPPORT_REQUESTS_TABLE_ID,
      rowId: id,
    });

    // CLEAN UP ASSOCIATED DOCUMENTS
    await deleteSupportDocuments(
      existingRequest.attachments ?? [],
    );
  } catch (error) {
    console.error("Error deleting support request:", error);
    throw error;
  }
};

// UPLOAD SUPPORT REQUEST DOCUMENT
export const uploadSupportDocument = async (
  file: File,
): Promise<SupportRequestAttachment> => {
  try {
    const response = await storage.createFile({
      bucketId: import.meta.env.VITE_APPWRITE_BUCKET_ID,
      fileId: ID.unique(),
      file,
    });

    return {
      fileId: response.$id,
      fileName: response.name,
      mimeType: file.type,
      size: file.size,
    };
  } catch (error) {
    console.error("Error uploading support document:", error);
    throw error;
  }
};

// DELETE SUPPORT REQUEST DOCUMENT
export const deleteSupportDocument = async (
  fileId: string,
): Promise<void> => {
  try {
    await storage.deleteFile({
      bucketId: import.meta.env.VITE_APPWRITE_BUCKET_ID,
      fileId,
    });
  } catch (error) {
    console.error("Error deleting support document:", error);
    throw error;
  }
};

// GET SUPPORT DOCUMENT VIEW URL
export const getSupportDocumentView = (
  fileId: string,
): string => {
  return storage.getFileView({
    bucketId: import.meta.env.VITE_APPWRITE_BUCKET_ID,
    fileId,
  }).toString();
};





// CREATE SUPPORT REQUEST ACTIVITY
export const createSupportRequestActivity = async (
  data: SupportRequestActivityPayload,
): Promise<SupportRequestActivity> => {
  try {
    const response = await tabledb.createRow({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId:
        import.meta.env.VITE_APPWRITE_SUPPORT_REQUEST_ACTIVITIES_TABLE_ID,
      rowId: ID.unique(),
      data: {
        requestId: data.requestId,
        userId: data.userId,
        status: data.status,
        message: data.message,
        updatedBy: data.updatedBy,
      },
    });

    return {
      $id: response.$id,
      $createdAt: response.$createdAt,
      requestId: response.requestId,
      userId: response.userId,
      status: response.status,
      message: response.message,
      updatedBy: response.updatedBy,
    } as SupportRequestActivity;

  } catch (error) {
    console.error("Error creating support request activity:", error);
    throw error;
  }
};



// GET SUPPORT REQUEST ACTIVITY HISTORY
export const getSupportRequestActivities = async (
  requestId: string,
): Promise<SupportRequestActivity[]> => {
  try {
    const response = await tabledb.listRows({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId:
        import.meta.env.VITE_APPWRITE_SUPPORT_REQUEST_ACTIVITIES_TABLE_ID,
      queries: [
        Query.equal("requestId", requestId),
        Query.orderAsc("$createdAt"),
        Query.limit(100),
      ],
    });

    return response.rows.map((row) => ({
      $id: row.$id,
      $createdAt: row.$createdAt,
      requestId: row.requestId,
      userId: row.userId,
      status: row.status,
      message: row.message,
      updatedBy: row.updatedBy,
    })) as SupportRequestActivity[];

  } catch (error) {
    console.error("Error fetching support request activities:", error);
    throw error;
  }
};
