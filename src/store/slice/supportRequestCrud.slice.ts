
// // import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// // import type {
// //   SupportRequest,
// //   SupportRequestPayload,
// //   UpdateSupportRequestPayload,
// //   SupportRequestsResult,
// // } from "../../types/interface/supportRequest.interface";

// // import {
// //   createSupportRequest,
// //   deleteSupportRequest,
// //   getSupportRequestActivities,
// //   getSupportRequestById,
// //   getSupportRequests,
// //   getUserSupportRequests,
// //   updateSupportRequest,
// // } from "../../services/helper/api-functions/supportRequest.function";
// // import type { SupportRequestActivity } from "../../types/interface/supportRequestActivity.interface";

// // // -------------------- STATE INTERFACE --------------------

// // interface SupportRequestState {
// //   supportRequests: SupportRequest[];
// //   userSupportRequests: SupportRequest[];
// //   selectedSupportRequest: SupportRequest | null;

// //     // UI State
// //   search: string;
// //   viewOpen: boolean;
// //   manageOpen: boolean;

// //   page: number;
// //   limit: number;
// //   totalItems: number;
// //   totalPages: number;

// //   isLoading: boolean;
// //   isError: boolean;
// //   errorMessage: string | null;

// //   deleteOpen: boolean;

// //   supportRequestActivities: SupportRequestActivity[];
// // isActivitiesLoading: boolean;
// // activitiesError: string | null;

// // activities: SupportRequestActivity[];
// // }

// // // -------------------- INITIAL STATE --------------------

// // const initialState: SupportRequestState = {
// //   supportRequests: [],
// //   userSupportRequests: [],
// //   selectedSupportRequest: null,


// //   // UI State
// //   search: "",
// //   viewOpen: false,
// //   manageOpen: false,

// //   page: 1,
// //   limit: 5,
// //   totalItems: 0,
// //   totalPages: 0,

// //   isLoading: false,
// //   isError: false,
// //   errorMessage: null,

// //   deleteOpen: false,

// //   supportRequestActivities: [],
// // isActivitiesLoading: false,
// // activitiesError: null,
// // activities: [],
// // };

// // // -------------------- CREATE SUPPORT REQUEST --------------------

// // export const createSupportRequestThunk = createAsyncThunk<
// //   SupportRequest,
// //   SupportRequestPayload,
// //   { rejectValue: string }
// // >("supportRequest/create", async (data, thunkAPI) => {
// //   try {
// //     return await createSupportRequest(data);
// //   } catch (error) {
// //     return thunkAPI.rejectWithValue(
// //       error instanceof Error
// //         ? error.message
// //         : "Failed to submit support request",
// //     );
// //   }
// // });

// // // -------------------- GET ALL SUPPORT REQUESTS --------------------

// // export const getSupportRequestsThunk = createAsyncThunk<
// //   SupportRequestsResult,
// //   { page: number; limit: number },
// //   { rejectValue: string }
// // >("supportRequest/getAll", async ({ page, limit }, thunkAPI) => {
// //   try {
// //     return await getSupportRequests(page, limit);
// //   } catch (error) {
// //     return thunkAPI.rejectWithValue(
// //       error instanceof Error
// //         ? error.message
// //         : "Failed to fetch support requests",
// //     );
// //   }
// // });

// // // -------------------- GET USER SUPPORT REQUESTS --------------------

// // export const getUserSupportRequestsThunk = createAsyncThunk<
// //   SupportRequest[],
// //   { userId: string; page: number; limit: number },
// //   { rejectValue: string }
// // >("supportRequest/getUserRequests", async ({ userId, page, limit }, thunkAPI) => {
// //   try {
// //     return await getUserSupportRequests(userId, page, limit);
// //   } catch (error) {
// //     return thunkAPI.rejectWithValue(
// //       error instanceof Error
// //         ? error.message
// //         : "Failed to fetch your support requests",
// //     );
// //   }
// // });

// // // -------------------- GET SINGLE SUPPORT REQUEST --------------------

// // export const getSupportRequestByIdThunk = createAsyncThunk<
// //   SupportRequest,
// //   string,
// //   { rejectValue: string }
// // >("supportRequest/getById", async (id, thunkAPI) => {
// //   try {
// //     return await getSupportRequestById(id);
// //   } catch (error) {
// //     return thunkAPI.rejectWithValue(
// //       error instanceof Error
// //         ? error.message
// //         : "Failed to fetch support request",
// //     );
// //   }
// // });

// // // -------------------- GET SUPPORT REQUEST ACTIVITIES --------------------

// // export const getSupportRequestActivitiesThunk = createAsyncThunk<
// //   SupportRequestActivity[],
// //   string,
// //   { rejectValue: string }
// // >(
// //   "supportRequest/getActivities",
// //   async (requestId, thunkAPI) => {
// //     try {
// //       return await getSupportRequestActivities(requestId);
// //     } catch (error) {
// //       return thunkAPI.rejectWithValue(
// //         error instanceof Error
// //           ? error.message
// //           : "Failed to fetch support request activities",
// //       );
// //     }
// //   },
// // );

// // // -------------------- UPDATE SUPPORT REQUEST --------------------

// // export const updateSupportRequestThunk = createAsyncThunk<
// //   SupportRequest,
// //   { id: string; data: UpdateSupportRequestPayload },
// //   { rejectValue: string }
// // >("supportRequest/update", async ({ id, data }, thunkAPI) => {
// //   try {
// //     return await updateSupportRequest(id, data);
// //   } catch (error) {
// //     return thunkAPI.rejectWithValue(
// //       error instanceof Error
// //         ? error.message
// //         : "Failed to update support request",
// //     );
// //   }
// // });

// // // -------------------- DELETE SUPPORT REQUEST --------------------

// // export const deleteSupportRequestThunk = createAsyncThunk<
// //   string,
// //   string,
// //   { rejectValue: string }
// // >("supportRequest/delete", async (id, thunkAPI) => {
// //   try {
// //     await deleteSupportRequest(id);
// //     return id;
// //   } catch (error) {
// //     return thunkAPI.rejectWithValue(
// //       error instanceof Error
// //         ? error.message
// //         : "Failed to delete support request",
// //     );
// //   }
// // });

// // // -------------------- SLICE --------------------

// // const supportRequestSlice = createSlice({
// //   name: "supportRequest",
// //   initialState,

// //   reducers: {
// //     // clearSelectedSupportRequest: (state) => {
// //     //   state.selectedSupportRequest = null;
// //     // },

// //     clearSupportRequestError: (state) => {
// //       state.isError = false;
// //       state.errorMessage = null;
// //     },

// //     // CHANGE PAGE
// //     setSupportRequestPage: (state, action) => {
// //       state.page = action.payload;
// //     },

// //     // CHANGE ROWS PER PAGE
// //     setSupportRequestLimit: (state, action) => {
// //       state.limit = action.payload;
// //       state.page = 1;
// //     },


// //     // SEARCH SUPPORT REQUESTS
// // setSupportRequestSearch: (state, action) => {
// //   state.search = action.payload;
// //   state.page = 1;
// // },

// // // OPEN/CLOSE VIEW DIALOG
// // setViewSupportDialog: (state, action) => {
// //   state.viewOpen = action.payload;
// // },

// // // OPEN/CLOSE MANAGE DIALOG
// // setManageSupportDialog: (state, action) => {
// //   state.manageOpen = action.payload;
// // },

// // // OPEN/CLOSE DELETE DIALOG
// // setDeleteSupportDialog: (state, action) => {
// //   state.deleteOpen = action.payload;
// // },

// // // CLEAR SELECTED REQUEST AND CLOSE DIALOGS
// // clearSelectedSupportRequest: (state) => {
// //   state.selectedSupportRequest = null;
// //   state.viewOpen = false;
// //   state.manageOpen = false;
// //    state.deleteOpen = false;


// //   state.supportRequestActivities = [];
// //   state.activitiesError = null;
// // },
// //   },

// //   extraReducers: (builder) => {
// //     builder

// //       // CREATE
// //       .addCase(createSupportRequestThunk.pending, (state) => {
// //         state.isLoading = true;
// //         state.isError = false;
// //         state.errorMessage = null;
// //       })
// //       .addCase(createSupportRequestThunk.fulfilled, (state, action) => {
// //         state.isLoading = false;
// //         state.userSupportRequests.unshift(action.payload);
// //       })
// //       .addCase(createSupportRequestThunk.rejected, (state, action) => {
// //         state.isLoading = false;
// //         state.isError = true;
// //         state.errorMessage =
// //           action.payload ?? "Failed to submit support request";
// //       })

// //       // GET ALL
// //       .addCase(getSupportRequestsThunk.pending, (state) => {
// //         state.isLoading = true;
// //         state.isError = false;
// //         state.errorMessage = null;
// //       })
// //       .addCase(getSupportRequestsThunk.fulfilled, (state, action) => {
// //         state.isLoading = false;

// //         state.supportRequests = action.payload.requests;
// //         state.totalItems = action.payload.total;
// //         state.totalPages = Math.ceil(
// //           action.payload.total / state.limit,
// //         );

// //         state.isError = false;
// //         state.errorMessage = null;
// //       })
// //       .addCase(getSupportRequestsThunk.rejected, (state, action) => {
// //         state.isLoading = false;
// //         state.isError = true;
// //         state.errorMessage =
// //           action.payload ?? "Failed to fetch support requests";
// //       })

// //       // GET USER REQUESTS
// //       .addCase(getUserSupportRequestsThunk.pending, (state) => {
// //         state.isLoading = true;
// //         state.isError = false;
// //         state.errorMessage = null;
// //       })
// //       .addCase(getUserSupportRequestsThunk.fulfilled, (state, action) => {
// //         state.isLoading = false;
// //         state.userSupportRequests = action.payload;
// //       })
// //       .addCase(getUserSupportRequestsThunk.rejected, (state, action) => {
// //         state.isLoading = false;
// //         state.isError = true;
// //         state.errorMessage =
// //           action.payload ?? "Failed to fetch your support requests";
// //       })

// //       // GET SINGLE
// //       .addCase(getSupportRequestByIdThunk.pending, (state) => {
// //         state.isLoading = true;
// //         state.isError = false;
// //         state.errorMessage = null;
// //       })
// //       .addCase(getSupportRequestByIdThunk.fulfilled, (state, action) => {
// //         state.isLoading = false;
// //         state.selectedSupportRequest = action.payload;
// //       })
// //       .addCase(getSupportRequestByIdThunk.rejected, (state, action) => {
// //         state.isLoading = false;
// //         state.isError = true;
// //         state.errorMessage =
// //           action.payload ?? "Failed to fetch support request";
// //       })

// //       // UPDATE
// //       .addCase(updateSupportRequestThunk.pending, (state) => {
// //         state.isLoading = true;
// //         state.isError = false;
// //         state.errorMessage = null;
// //       })
// //       .addCase(updateSupportRequestThunk.fulfilled, (state, action) => {
// //         state.isLoading = false;

// //         const updatedRequest = action.payload;

// //         state.supportRequests = state.supportRequests.map((request) =>
// //           request.$id === updatedRequest.$id ? updatedRequest : request,
// //         );

// //         state.userSupportRequests = state.userSupportRequests.map((request) =>
// //           request.$id === updatedRequest.$id ? updatedRequest : request,
// //         );

// //         if (state.selectedSupportRequest?.$id === updatedRequest.$id) {
// //           state.selectedSupportRequest = updatedRequest;
// //         }
// //       })
// //       .addCase(updateSupportRequestThunk.rejected, (state, action) => {
// //         state.isLoading = false;
// //         state.isError = true;
// //         state.errorMessage =
// //           action.payload ?? "Failed to update support request";
// //       })

// //       // GET SUPPORT REQUEST ACTIVITIES

// // .addCase(getSupportRequestActivitiesThunk.pending, (state) => {
// //   state.isActivitiesLoading = true;
// //   state.activitiesError = null;
// // })

// // .addCase(getSupportRequestActivitiesThunk.fulfilled, (state, action) => {
// //   state.isActivitiesLoading = false;
// //   state.supportRequestActivities = action.payload;
// // })

// // .addCase(getSupportRequestActivitiesThunk.rejected, (state, action) => {
// //   state.isActivitiesLoading = false;
// //   state.activitiesError =
// //     action.payload ?? "Failed to fetch support request activities";
// // })

// //       // DELETE
// //       .addCase(deleteSupportRequestThunk.pending, (state) => {
// //         state.isLoading = true;
// //         state.isError = false;
// //         state.errorMessage = null;
// //       })
// //       .addCase(deleteSupportRequestThunk.fulfilled, (state, action) => {
// //         state.isLoading = false;

// //         state.supportRequests = state.supportRequests.filter(
// //           (request) => request.$id !== action.payload,
// //         );

// //         state.userSupportRequests = state.userSupportRequests.filter(
// //           (request) => request.$id !== action.payload,
// //         );

// //         if (state.selectedSupportRequest?.$id === action.payload) {
// //           state.selectedSupportRequest = null;
// //         }
// //       })
// //       .addCase(deleteSupportRequestThunk.rejected, (state, action) => {
// //         state.isLoading = false;
// //         state.isError = true;
// //         state.errorMessage =
// //           action.payload ?? "Failed to delete support request";
// //       });
// //   },
// // });

// // // -------------------- EXPORT ACTIONS --------------------

// // // export const {
// // //   clearSelectedSupportRequest,
// // //   clearSupportRequestError,
// // //   setSupportRequestPage,
// // //   setSupportRequestLimit,
// // // } = supportRequestSlice.actions;

// // export const {
// //   clearSelectedSupportRequest,
// //   clearSupportRequestError,
// //   setSupportRequestPage,
// //   setSupportRequestLimit,
// //   setSupportRequestSearch,
// //   setViewSupportDialog,
// //   setManageSupportDialog,
// //   setDeleteSupportDialog,
// // } = supportRequestSlice.actions;

// // export default supportRequestSlice.reducer;










// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// import type {
//   SupportRequest,
//   SupportRequestPayload,
//   UpdateSupportRequestPayload,
//   SupportRequestsResult,
// } from "../../types/interface/supportRequest.interface";

// import type { SupportRequestActivity } from "../../types/interface/supportRequestActivity.interface";

// import {
//   createSupportRequest,
//   deleteSupportRequest,
//   getSupportRequestActivities,
//   getSupportRequestById,
//   getSupportRequests,
//   getUserSupportRequests,
//   updateSupportRequest,
// } from "../../services/helper/api-functions/supportRequest.function";

// // -------------------- STATE INTERFACE --------------------

// interface SupportRequestState {
//   supportRequests: SupportRequest[];
//   userSupportRequests: SupportRequest[];
//   selectedSupportRequest: SupportRequest | null;

//   // Activity Timeline State
//   supportRequestActivities: SupportRequestActivity[];
//   isActivitiesLoading: boolean;
//   activitiesError: string | null;

//   // UI State
//   search: string;
//   viewOpen: boolean;
//   manageOpen: boolean;
//   deleteOpen: boolean;

//   // Pagination
//   page: number;
//   limit: number;
//   totalItems: number;
//   totalPages: number;

//   // Loading and Error
//   isLoading: boolean;
//   isError: boolean;
//   errorMessage: string | null;
// }

// // -------------------- INITIAL STATE --------------------

// const initialState: SupportRequestState = {
//   supportRequests: [],
//   userSupportRequests: [],
//   selectedSupportRequest: null,

//   // Activity Timeline
//   supportRequestActivities: [],
//   isActivitiesLoading: false,
//   activitiesError: null,

//   // UI State
//   search: "",
//   viewOpen: false,
//   manageOpen: false,
//   deleteOpen: false,

//   // Pagination
//   page: 1,
//   limit: 5,
//   totalItems: 0,
//   totalPages: 0,

//   // Loading and Error
//   isLoading: false,
//   isError: false,
//   errorMessage: null,
// };

// // -------------------- CREATE SUPPORT REQUEST --------------------

// export const createSupportRequestThunk = createAsyncThunk<
//   SupportRequest,
//   SupportRequestPayload,
//   { rejectValue: string }
// >("supportRequest/create", async (data, thunkAPI) => {
//   try {
//     return await createSupportRequest(data);
//   } catch (error) {
//     return thunkAPI.rejectWithValue(
//       error instanceof Error
//         ? error.message
//         : "Failed to submit support request",
//     );
//   }
// });

// // -------------------- GET ALL SUPPORT REQUESTS --------------------

// export const getSupportRequestsThunk = createAsyncThunk<
//   SupportRequestsResult,
//   { page: number; limit: number },
//   { rejectValue: string }
// >("supportRequest/getAll", async ({ page, limit }, thunkAPI) => {
//   try {
//     return await getSupportRequests(page, limit);
//   } catch (error) {
//     return thunkAPI.rejectWithValue(
//       error instanceof Error
//         ? error.message
//         : "Failed to fetch support requests",
//     );
//   }
// });

// // -------------------- GET USER SUPPORT REQUESTS --------------------

// export const getUserSupportRequestsThunk = createAsyncThunk<
//   SupportRequest[],
//   { userId: string; page: number; limit: number },
//   { rejectValue: string }
// >("supportRequest/getUserRequests", async ({ userId, page, limit }, thunkAPI) => {
//   try {
//     return await getUserSupportRequests(userId, page, limit);
//   } catch (error) {
//     return thunkAPI.rejectWithValue(
//       error instanceof Error
//         ? error.message
//         : "Failed to fetch your support requests",
//     );
//   }
// });

// // -------------------- GET SINGLE SUPPORT REQUEST --------------------

// export const getSupportRequestByIdThunk = createAsyncThunk<
//   SupportRequest,
//   string,
//   { rejectValue: string }
// >("supportRequest/getById", async (id, thunkAPI) => {
//   try {
//     return await getSupportRequestById(id);
//   } catch (error) {
//     return thunkAPI.rejectWithValue(
//       error instanceof Error
//         ? error.message
//         : "Failed to fetch support request",
//     );
//   }
// });

// // -------------------- GET SUPPORT REQUEST ACTIVITIES --------------------

// export const getSupportRequestActivitiesThunk = createAsyncThunk<
//   SupportRequestActivity[],
//   string,
//   { rejectValue: string }
// >("supportRequest/getActivities", async (requestId, thunkAPI) => {
//   try {
//     return await getSupportRequestActivities(requestId);
//   } catch (error) {
//     return thunkAPI.rejectWithValue(
//       error instanceof Error
//         ? error.message
//         : "Failed to fetch support request activities",
//     );
//   }
// });

// // -------------------- UPDATE SUPPORT REQUEST --------------------

// export const updateSupportRequestThunk = createAsyncThunk<
//   SupportRequest,
//   { id: string; data: UpdateSupportRequestPayload },
//   { rejectValue: string }
// >("supportRequest/update", async ({ id, data }, thunkAPI) => {
//   try {
//     return await updateSupportRequest(id, data);
//   } catch (error) {
//     return thunkAPI.rejectWithValue(
//       error instanceof Error
//         ? error.message
//         : "Failed to update support request",
//     );
//   }
// });

// // -------------------- DELETE SUPPORT REQUEST --------------------

// export const deleteSupportRequestThunk = createAsyncThunk<
//   string,
//   string,
//   { rejectValue: string }
// >("supportRequest/delete", async (id, thunkAPI) => {
//   try {
//     await deleteSupportRequest(id);
//     return id;
//   } catch (error) {
//     return thunkAPI.rejectWithValue(
//       error instanceof Error
//         ? error.message
//         : "Failed to delete support request",
//     );
//   }
// });

// // -------------------- SLICE --------------------

// const supportRequestSlice = createSlice({
//   name: "supportRequest",
//   initialState,

//   reducers: {
//     // CLEAR SUPPORT REQUEST ERROR
//     clearSupportRequestError: (state) => {
//       state.isError = false;
//       state.errorMessage = null;
//     },

//     // CHANGE PAGE
//     setSupportRequestPage: (state, action) => {
//       state.page = action.payload;
//     },

//     // CHANGE ROWS PER PAGE
//     setSupportRequestLimit: (state, action) => {
//       state.limit = action.payload;
//       state.page = 1;
//     },

//     // SEARCH SUPPORT REQUESTS
//     setSupportRequestSearch: (state, action) => {
//       state.search = action.payload;
//       state.page = 1;
//     },

//     // OPEN/CLOSE VIEW DIALOG
//     setViewSupportDialog: (state, action) => {
//       state.viewOpen = action.payload;
//     },

//     // OPEN/CLOSE MANAGE DIALOG
//     setManageSupportDialog: (state, action) => {
//       state.manageOpen = action.payload;
//     },

//     // OPEN/CLOSE DELETE DIALOG
//     setDeleteSupportDialog: (state, action) => {
//       state.deleteOpen = action.payload;
//     },

//     // CLEAR SELECTED REQUEST AND CLOSE DIALOGS
//     clearSelectedSupportRequest: (state) => {
//       state.selectedSupportRequest = null;

//       state.viewOpen = false;
//       state.manageOpen = false;
//       state.deleteOpen = false;

//       // Clear activity timeline
//       state.supportRequestActivities = [];
//       state.isActivitiesLoading = false;
//       state.activitiesError = null;
//     },
//   },

//   extraReducers: (builder) => {
//     builder

//       // -------------------- CREATE --------------------

//       .addCase(createSupportRequestThunk.pending, (state) => {
//         state.isLoading = true;
//         state.isError = false;
//         state.errorMessage = null;
//       })
//       .addCase(createSupportRequestThunk.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.userSupportRequests.unshift(action.payload);
//       })
//       .addCase(createSupportRequestThunk.rejected, (state, action) => {
//         state.isLoading = false;
//         state.isError = true;
//         state.errorMessage =
//           action.payload ?? "Failed to submit support request";
//       })

//       // -------------------- GET ALL --------------------

//       .addCase(getSupportRequestsThunk.pending, (state) => {
//         state.isLoading = true;
//         state.isError = false;
//         state.errorMessage = null;
//       })
//       .addCase(getSupportRequestsThunk.fulfilled, (state, action) => {
//         state.isLoading = false;

//         state.supportRequests = action.payload.requests;
//         state.totalItems = action.payload.total;
//         state.totalPages = Math.ceil(
//           action.payload.total / state.limit,
//         );

//         state.isError = false;
//         state.errorMessage = null;
//       })
//       .addCase(getSupportRequestsThunk.rejected, (state, action) => {
//         state.isLoading = false;
//         state.isError = true;
//         state.errorMessage =
//           action.payload ?? "Failed to fetch support requests";
//       })

//       // -------------------- GET USER REQUESTS --------------------

//       .addCase(getUserSupportRequestsThunk.pending, (state) => {
//         state.isLoading = true;
//         state.isError = false;
//         state.errorMessage = null;
//       })
//       .addCase(getUserSupportRequestsThunk.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.userSupportRequests = action.payload;
//       })
//       .addCase(getUserSupportRequestsThunk.rejected, (state, action) => {
//         state.isLoading = false;
//         state.isError = true;
//         state.errorMessage =
//           action.payload ?? "Failed to fetch your support requests";
//       })

//       // -------------------- GET SINGLE --------------------

//       .addCase(getSupportRequestByIdThunk.pending, (state) => {
//         state.isLoading = true;
//         state.isError = false;
//         state.errorMessage = null;
//       })
//       .addCase(getSupportRequestByIdThunk.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.selectedSupportRequest = action.payload;
//       })
//       .addCase(getSupportRequestByIdThunk.rejected, (state, action) => {
//         state.isLoading = false;
//         state.isError = true;
//         state.errorMessage =
//           action.payload ?? "Failed to fetch support request";
//       })

//       // -------------------- GET SUPPORT REQUEST ACTIVITIES --------------------

//       .addCase(getSupportRequestActivitiesThunk.pending, (state) => {
//         state.isActivitiesLoading = true;
//         state.activitiesError = null;
//         state.supportRequestActivities = [];
//       })
//       .addCase(getSupportRequestActivitiesThunk.fulfilled, (state, action) => {
//         state.isActivitiesLoading = false;
//         state.supportRequestActivities = action.payload;
//       })
//       .addCase(getSupportRequestActivitiesThunk.rejected, (state, action) => {
//         state.isActivitiesLoading = false;
//         state.activitiesError =
//           action.payload ?? "Failed to fetch support request activities";
//       })

//       // -------------------- UPDATE --------------------

//       .addCase(updateSupportRequestThunk.pending, (state) => {
//         state.isLoading = true;
//         state.isError = false;
//         state.errorMessage = null;
//       })
//       .addCase(updateSupportRequestThunk.fulfilled, (state, action) => {
//         state.isLoading = false;

//         const updatedRequest = action.payload;

//         state.supportRequests = state.supportRequests.map((request) =>
//           request.$id === updatedRequest.$id ? updatedRequest : request,
//         );

//         state.userSupportRequests = state.userSupportRequests.map((request) =>
//           request.$id === updatedRequest.$id ? updatedRequest : request,
//         );

//         if (state.selectedSupportRequest?.$id === updatedRequest.$id) {
//           state.selectedSupportRequest = updatedRequest;
//         }
//       })
//       .addCase(updateSupportRequestThunk.rejected, (state, action) => {
//         state.isLoading = false;
//         state.isError = true;
//         state.errorMessage =
//           action.payload ?? "Failed to update support request";
//       })

//       // -------------------- DELETE --------------------

//       .addCase(deleteSupportRequestThunk.pending, (state) => {
//         state.isLoading = true;
//         state.isError = false;
//         state.errorMessage = null;
//       })
//       .addCase(deleteSupportRequestThunk.fulfilled, (state, action) => {
//         state.isLoading = false;

//         state.supportRequests = state.supportRequests.filter(
//           (request) => request.$id !== action.payload,
//         );

//         state.userSupportRequests = state.userSupportRequests.filter(
//           (request) => request.$id !== action.payload,
//         );

//         if (state.selectedSupportRequest?.$id === action.payload) {
//           state.selectedSupportRequest = null;
//           state.supportRequestActivities = [];
//           state.isActivitiesLoading = false;
//           state.activitiesError = null;
//         }
//       })
//       .addCase(deleteSupportRequestThunk.rejected, (state, action) => {
//         state.isLoading = false;
//         state.isError = true;
//         state.errorMessage =
//           action.payload ?? "Failed to delete support request";
//       });
//   },
// });

// // -------------------- EXPORT ACTIONS --------------------

// export const {
//   clearSelectedSupportRequest,
//   clearSupportRequestError,
//   setSupportRequestPage,
//   setSupportRequestLimit,
//   setSupportRequestSearch,
//   setViewSupportDialog,
//   setManageSupportDialog,
//   setDeleteSupportDialog,
// } = supportRequestSlice.actions;

// export default supportRequestSlice.reducer;











import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import type {
  SupportRequest,
  SupportRequestPayload,
  UpdateSupportRequestPayload,
  SupportRequestsResult,
} from "../../types/interface/supportRequest.interface";

import type { SupportRequestActivity } from "../../types/interface/supportRequestActivity.interface";

import {
  createSupportRequest,
  deleteSupportRequest,
  getSupportRequestActivities,
  getSupportRequestById,
  getSupportRequests,
  getUserSupportRequests,
  updateSupportRequest,
} from "../../services/helper/api-functions/supportRequest.function";
import { getAllAdminUsersFns } from "../../services/helper/api-functions/userManagement.function";
import { createNotificationFns } from "../../services/helper/api-functions/notification.function";

// -------------------- STATE INTERFACE --------------------

interface SupportRequestState {
  supportRequests: SupportRequest[];
  userSupportRequests: SupportRequest[];
  selectedSupportRequest: SupportRequest | null;

  // Activity Timeline State
  // Each request has its own activity history
  supportRequestActivities: Record<string, SupportRequestActivity[]>;
  isActivitiesLoading: boolean;
  activitiesError: string | null;

  // UI State
  search: string;
  viewOpen: boolean;
  manageOpen: boolean;
  deleteOpen: boolean;

  // Pagination
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;

  // Loading and Error
  isLoading: boolean;
  isError: boolean;
  errorMessage: string | null;
}

// -------------------- INITIAL STATE --------------------

const initialState: SupportRequestState = {
  supportRequests: [],
  userSupportRequests: [],
  selectedSupportRequest: null,

  // Activity Timeline
  supportRequestActivities: {},
  isActivitiesLoading: false,
  activitiesError: null,

  // UI State
  search: "",
  viewOpen: false,
  manageOpen: false,
  deleteOpen: false,

  // Pagination
  page: 1,
  limit: 5,
  totalItems: 0,
  totalPages: 0,

  // Loading and Error
  isLoading: false,
  isError: false,
  errorMessage: null,
};

// -------------------- CREATE SUPPORT REQUEST --------------------

// export const createSupportRequestThunk = createAsyncThunk<
//   SupportRequest,
//   SupportRequestPayload,
//   { rejectValue: string }
// >("supportRequest/create", async (data, thunkAPI) => {
//   try {
//     return await createSupportRequest(data);
//   } catch (error) {
//     return thunkAPI.rejectWithValue(
//       error instanceof Error
//         ? error.message
//         : "Failed to submit support request",
//     );
//   }
// });

// -------------------- CREATE SUPPORT REQUEST --------------------

export const createSupportRequestThunk = createAsyncThunk<
  SupportRequest,
  SupportRequestPayload,
  { rejectValue: string }
>("supportRequest/create", async (data, thunkAPI) => {
  try {
    // 1. Create support request
    const response = await createSupportRequest(data);

    // 2. Notify admins
    try {
      const admins = await getAllAdminUsersFns();

      // 3. Create notification for each admin
      await Promise.all(
        admins.map((admin) =>
          createNotificationFns({
            userId: admin.$id,
            requestId: response.$id,
            title: "New Support Request",
            message: "A new support request has been submitted.",
            type: "new_support_request",
            isRead: false,
          }),
        ),
      );
    } catch (notificationError) {
      console.error(
        "Support request created, but admin notification failed:",
        notificationError,
      );
    }

    // 4. Return successfully created request
    return response;
  } catch (error) {
    return thunkAPI.rejectWithValue(
      error instanceof Error
        ? error.message
        : "Failed to submit support request",
    );
  }
});

// -------------------- GET ALL SUPPORT REQUESTS --------------------

export const getSupportRequestsThunk = createAsyncThunk<
  SupportRequestsResult,
  { page: number; limit: number },
  { rejectValue: string }
>("supportRequest/getAll", async ({ page, limit }, thunkAPI) => {
  try {
    return await getSupportRequests(page, limit);
  } catch (error) {
    return thunkAPI.rejectWithValue(
      error instanceof Error
        ? error.message
        : "Failed to fetch support requests",
    );
  }
});

// -------------------- GET USER SUPPORT REQUESTS --------------------

export const getUserSupportRequestsThunk = createAsyncThunk<
  SupportRequest[],
  { userId: string; page: number; limit: number },
  { rejectValue: string }
>("supportRequest/getUserRequests", async ({ userId, page, limit }, thunkAPI) => {
  try {
    return await getUserSupportRequests(userId, page, limit);
  } catch (error) {
    return thunkAPI.rejectWithValue(
      error instanceof Error
        ? error.message
        : "Failed to fetch your support requests",
    );
  }
});

// -------------------- GET SINGLE SUPPORT REQUEST --------------------

export const getSupportRequestByIdThunk = createAsyncThunk<
  SupportRequest,
  string,
  { rejectValue: string }
>("supportRequest/getById", async (id, thunkAPI) => {
  try {
    return await getSupportRequestById(id);
  } catch (error) {
    return thunkAPI.rejectWithValue(
      error instanceof Error
        ? error.message
        : "Failed to fetch support request",
    );
  }
});

// -------------------- GET SUPPORT REQUEST ACTIVITIES --------------------

export const getSupportRequestActivitiesThunk = createAsyncThunk<
  SupportRequestActivity[],
  string,
  { rejectValue: string }
>("supportRequest/getActivities", async (requestId, thunkAPI) => {
  try {
    return await getSupportRequestActivities(requestId);
  } catch (error) {
    return thunkAPI.rejectWithValue(
      error instanceof Error
        ? error.message
        : "Failed to fetch support request activities",
    );
  }
});

// -------------------- UPDATE SUPPORT REQUEST --------------------

export const updateSupportRequestThunk = createAsyncThunk<
  SupportRequest,
  { id: string; data: UpdateSupportRequestPayload },
  { rejectValue: string }
>("supportRequest/update", async ({ id, data }, thunkAPI) => {
  try {
    return await updateSupportRequest(id, data);
  } catch (error) {
    return thunkAPI.rejectWithValue(
      error instanceof Error
        ? error.message
        : "Failed to update support request",
    );
  }
});

// -------------------- DELETE SUPPORT REQUEST --------------------

export const deleteSupportRequestThunk = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>("supportRequest/delete", async (id, thunkAPI) => {
  try {
    await deleteSupportRequest(id);
    return id;
  } catch (error) {
    return thunkAPI.rejectWithValue(
      error instanceof Error
        ? error.message
        : "Failed to delete support request",
    );
  }
});

// -------------------- SLICE --------------------

const supportRequestSlice = createSlice({
  name: "supportRequest",
  initialState,

  reducers: {
    // CLEAR SUPPORT REQUEST ERROR
    clearSupportRequestError: (state) => {
      state.isError = false;
      state.errorMessage = null;
    },

    // CHANGE PAGE
    setSupportRequestPage: (state, action) => {
      state.page = action.payload;
    },

    // CHANGE ROWS PER PAGE
    setSupportRequestLimit: (state, action) => {
      state.limit = action.payload;
      state.page = 1;
    },

    // SEARCH SUPPORT REQUESTS
    setSupportRequestSearch: (state, action) => {
      state.search = action.payload;
      state.page = 1;
    },

    // OPEN/CLOSE VIEW DIALOG
    setViewSupportDialog: (state, action) => {
      state.viewOpen = action.payload;
    },

    // OPEN/CLOSE MANAGE DIALOG
    setManageSupportDialog: (state, action) => {
      state.manageOpen = action.payload;
    },

    // OPEN/CLOSE DELETE DIALOG
    setDeleteSupportDialog: (state, action) => {
      state.deleteOpen = action.payload;
    },

    // CLEAR SELECTED REQUEST AND CLOSE DIALOGS
    clearSelectedSupportRequest: (state) => {
      state.selectedSupportRequest = null;

      state.viewOpen = false;
      state.manageOpen = false;
      state.deleteOpen = false;

      // Do not clear activity history here.
      // Other request cards may still need their activities.
    },
  },

  extraReducers: (builder) => {
    builder

      // -------------------- CREATE --------------------

      .addCase(createSupportRequestThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = null;
      })
      .addCase(createSupportRequestThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userSupportRequests.unshift(action.payload);
      })
      .addCase(createSupportRequestThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage =
          action.payload ?? "Failed to submit support request";
      })

      // -------------------- GET ALL --------------------

      .addCase(getSupportRequestsThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = null;
      })
      .addCase(getSupportRequestsThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        state.supportRequests = action.payload.requests;
        state.totalItems = action.payload.total;
        state.totalPages = Math.ceil(
          action.payload.total / state.limit,
        );

        state.isError = false;
        state.errorMessage = null;
      })
      .addCase(getSupportRequestsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage =
          action.payload ?? "Failed to fetch support requests";
      })

      // -------------------- GET USER REQUESTS --------------------

      .addCase(getUserSupportRequestsThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = null;
      })
      .addCase(getUserSupportRequestsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userSupportRequests = action.payload;
      })
      .addCase(getUserSupportRequestsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage =
          action.payload ?? "Failed to fetch your support requests";
      })

      // -------------------- GET SINGLE --------------------

      .addCase(getSupportRequestByIdThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = null;
      })
      .addCase(getSupportRequestByIdThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedSupportRequest = action.payload;
      })
      .addCase(getSupportRequestByIdThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage =
          action.payload ?? "Failed to fetch support request";
      })

      // -------------------- GET SUPPORT REQUEST ACTIVITIES --------------------

      .addCase(getSupportRequestActivitiesThunk.pending, (state) => {
        state.isActivitiesLoading = true;
        state.activitiesError = null;
      })
      .addCase(getSupportRequestActivitiesThunk.fulfilled, (state, action) => {
        state.isActivitiesLoading = false;

        // Save activities against their own request ID
        state.supportRequestActivities[action.meta.arg] = action.payload;
      })
      .addCase(getSupportRequestActivitiesThunk.rejected, (state, action) => {
        state.isActivitiesLoading = false;

        state.activitiesError =
          action.payload ?? "Failed to fetch support request activities";
      })

      // -------------------- UPDATE --------------------

      .addCase(updateSupportRequestThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = null;
      })
      .addCase(updateSupportRequestThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        const updatedRequest = action.payload;

        state.supportRequests = state.supportRequests.map((request) =>
          request.$id === updatedRequest.$id ? updatedRequest : request,
        );

        state.userSupportRequests = state.userSupportRequests.map((request) =>
          request.$id === updatedRequest.$id ? updatedRequest : request,
        );

        if (state.selectedSupportRequest?.$id === updatedRequest.$id) {
          state.selectedSupportRequest = updatedRequest;
        }
      })
      .addCase(updateSupportRequestThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage =
          action.payload ?? "Failed to update support request";
      })

      // -------------------- DELETE --------------------

      .addCase(deleteSupportRequestThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = null;
      })
      .addCase(deleteSupportRequestThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        state.supportRequests = state.supportRequests.filter(
          (request) => request.$id !== action.payload,
        );

        state.userSupportRequests = state.userSupportRequests.filter(
          (request) => request.$id !== action.payload,
        );

        if (state.selectedSupportRequest?.$id === action.payload) {
          state.selectedSupportRequest = null;
        }

        // Delete only this request's activity history
        delete state.supportRequestActivities[action.payload];
      })
      .addCase(deleteSupportRequestThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage =
          action.payload ?? "Failed to delete support request";
      });
  },
});

// -------------------- EXPORT ACTIONS --------------------

export const {
  clearSelectedSupportRequest,
  clearSupportRequestError,
  setSupportRequestPage,
  setSupportRequestLimit,
  setSupportRequestSearch,
  setViewSupportDialog,
  setManageSupportDialog,
  setDeleteSupportDialog,
} = supportRequestSlice.actions;

export default supportRequestSlice.reducer;
