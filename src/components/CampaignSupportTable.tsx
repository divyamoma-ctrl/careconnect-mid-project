
// import { useEffect, useState } from "react";

// import {
//   Box,
//   Card,
//   Chip,
//   CircularProgress,
//   Container,
//   InputAdornment,
//   MenuItem,
//   Paper,
//   Select,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TextField,
//   Typography,
//   Button,
// } from "@mui/material";

// import { Search } from "lucide-react";

// import { useAppDispatch, useAppSelector } from "../hooks/useRedux";

// import {
//   getCampaignSupportRecordsThunk,
//   setFirstPage,
//   setLimit,
//   setNext,
//   setPrev,
// } from "../store/slice/campaignSupport.slice";

// import { getCampaignsThunk } from "../store/slice/campaignCrud.slice";
// import type { CampaignSupport } from "../types/interface/campaignSupport.Interface";



// const CampaignSupportTable = () => {
//   const dispatch = useAppDispatch();

//   const [search, setSearch] = useState("");

//   const {
//     isLoading,
//     isError,
//     campaignSupportRecords,
//     pagination,
//   } = useAppSelector((state) => state.campaignSupport);

//   const { campaigns } = useAppSelector(
//     (state) => state.campaignCrud,
//   );

//   // Fetch Campaign Support Records
//   useEffect(() => {
//     dispatch(
//       getCampaignSupportRecordsThunk({
//         page: pagination.page,
//         limit: pagination.limit,
//         search: search,
//       }),
//     );
//   }, [dispatch, pagination.page, pagination.limit, search]);

//   // Fetch Campaigns for Campaign Title
//   useEffect(() => {
//     dispatch(
//       getCampaignsThunk({
//         page: 1,
//         limit: 100,
//       }),
//     );
//   }, [dispatch]);

//   return (
//     <Container maxWidth="xl">

//       {/* Header */}
//       <Box sx={{ mb: 3 }}>
//         <Typography variant="h5">
//           Campaign Support Records
//         </Typography>

//         <Typography variant="body2" color="text.secondary">
//           View all users who have supported campaigns.
//         </Typography>
//       </Box>

//       {/* Search */}
//       <Card
//         elevation={0}
//         sx={{
//           p: 2,
//           mb: 3,
//           border: "1px solid #E7E5E4",
//           borderRadius: 2,
//           bgcolor: "#FFFFFF",
//         }}
//       >
//         <TextField
//           fullWidth
//           size="small"
//           placeholder="Search by donor name..."
//           value={search}
//           onChange={(event) => {
//             setSearch(event.target.value);
//             dispatch(setFirstPage());
//           }}
//           sx={{
//             "& .MuiOutlinedInput-root": {
//               borderRadius: 2,
//               bgcolor: "#FFFFFF",
//               "& fieldset": {
//                 borderColor: "#E7E5E4",
//               },
//               "&:hover fieldset": {
//                 borderColor: "#D6D3D1",
//               },
//               "&.Mui-focused fieldset": {
//                 borderColor: "#D97706",
//               },
//             },
//           }}
//           slotProps={{
//             input: {
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <Search size={18} color="#78716C" />
//                 </InputAdornment>
//               ),
//             },
//           }}
//         />
//       </Card>

//       {/* Table */}
//       <TableContainer
//         component={Paper}
//         elevation={0}
//         sx={{
//           border: 1,
//           borderColor: "divider",
//           borderRadius: 3,
//           overflowX: "auto",
//         }}
//       >
//         <Table sx={{ minWidth: 1200 }}>

//           <TableHead>
//             <TableRow sx={{ bgcolor: "action.hover" }}>
//               {[
//                 "Donor Name",
//                 "Email",
//                 "Phone",
//                 "Campaign",
//                 "Amount",
//                 "Message",
//                 "Payment Status",
//                 "Support Date",
//               ].map((heading) => (
//                 <TableCell key={heading} sx={{ fontWeight: 700 }}>
//                   {heading}
//                 </TableCell>
//               ))}
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {isLoading ? (
//               <TableRow>
//                 <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
//                   <CircularProgress size={28} />
//                 </TableCell>
//               </TableRow>
//             ) : isError ? (
//               <TableRow>
//                 <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
//                   <Typography color="error">
//                     {isError}
//                   </Typography>
//                 </TableCell>
//               </TableRow>
//             ) : campaignSupportRecords.length > 0 ? (
//               campaignSupportRecords.map(
//                 (record: CampaignSupport) => {

//                   const campaign = campaigns.find(
//                     (item) => item.$id === record.campaignId,
//                   );

//                   return (
//                     <TableRow key={record.$id} hover>

//                       <TableCell>
//                         {record.donorName}
//                       </TableCell>

//                       <TableCell>
//                         {record.email}
//                       </TableCell>

//                       <TableCell>
//                         {record.phone}
//                       </TableCell>

//                       <TableCell>
//                         {campaign?.title || "Campaign not found"}
//                       </TableCell>

//                       <TableCell>
//                         ₹{record.amount.toLocaleString("en-IN")}
//                       </TableCell>

//                       <TableCell>
//                         {record.message || "No message"}
//                       </TableCell>

//                       <TableCell>
//                         <Chip
//                           size="small"
//                           label={record.paymentStatus}
//                           color={
//                             record.paymentStatus === "success"
//                               ? "success"
//                               : record.paymentStatus === "pending"
//                                 ? "warning"
//                                 : "error"
//                           }
//                           sx={{ textTransform: "capitalize" }}
//                         />
//                       </TableCell>

//                       <TableCell>
//                         {new Date(
//                           record.$createdAt,
//                         ).toLocaleDateString("en-IN")}
//                       </TableCell>

//                     </TableRow>
//                   );
//                 }
//               )
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
//                   <Typography color="text.secondary">
//                     No campaign support records found.
//                   </Typography>
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>

//         </Table>
//       </TableContainer>

//       {/* Pagination */}
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           mt: 2,
//           gap: 2,
//           flexWrap: "wrap",
//         }}
//       >
//         <Select
//           size="small"
//           value={pagination.limit}
//           onChange={(event) =>
//             dispatch(setLimit(Number(event.target.value)))
//           }
//         >
//           <MenuItem value={5}>5</MenuItem>
//           <MenuItem value={10}>10</MenuItem>
//           <MenuItem value={15}>15</MenuItem>
//           <MenuItem value={20}>20</MenuItem>
//         </Select>

//         <Typography variant="body2" color="text.secondary">
//           {pagination.page} of {pagination.totalPages} | Result:{" "}
//           {pagination.totalItems}
//         </Typography>

//         <Box sx={{ display: "flex", gap: 1 }}>
//           <Button
//             variant="outlined"
//             disabled={pagination.page <= 1 || isLoading}
//             onClick={() => dispatch(setPrev())}
//             sx={{ textTransform: "none" }}
//           >
//             Prev
//           </Button>

//           <Button
//             variant="outlined"
//             disabled={
//               pagination.page >= pagination.totalPages || isLoading
//             }
//             onClick={() => dispatch(setNext())}
//             sx={{ textTransform: "none" }}
//           >
//             Next
//           </Button>
//         </Box>
//       </Box>

//     </Container>
//   );
// };

// export default CampaignSupportTable;




import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Card,
  Chip,
  CircularProgress,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  Search,
  Eye,
  RefreshCw,
  Trash2,
} from "lucide-react";

import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../hooks/useRedux";

import {
  getCampaignSupportRecordsThunk,
  updateCampaignSupportStatusThunk,
  deleteCampaignSupportThunk,
  setFirstPage,
  setLimit,
  setNext,
  setPrev,
} from "../store/slice/campaignSupport.slice";

import { getCampaignsThunk } from "../store/slice/campaignCrud.slice";

import type {
  CampaignSupport,
} from "../types/interface/campaignSupport.Interface";

const CampaignSupportTable = () => {
  const dispatch = useAppDispatch();

  const [search, setSearch] = useState("");

  // Selected record for dialogs
  const [selectedRecord, setSelectedRecord] =
    useState<CampaignSupport | null>(null);

  // Dialog states
  const [viewOpen, setViewOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  // Updated payment status
  const [updatedStatus, setUpdatedStatus] =
    useState<CampaignSupport["paymentStatus"]>("pending");

  const {
    isLoading,
    isError,
    campaignSupportRecords,
    pagination,
  } = useAppSelector((state) => state.campaignSupport);

  const { campaigns } = useAppSelector(
    (state) => state.campaignCrud,
  );

  // Fetch Campaign Support Records
  useEffect(() => {
    dispatch(
      getCampaignSupportRecordsThunk({
        page: pagination.page,
        limit: pagination.limit,
        search,
      }),
    );
  }, [dispatch, pagination.page, pagination.limit, search]);

  // Fetch Campaigns for Campaign Title
  useEffect(() => {
    dispatch(
      getCampaignsThunk({
        page: 1,
        limit: 100,
      }),
    );
  }, [dispatch]);

  // Find Campaign
  const selectedCampaign = campaigns.find(
    (item) => item.$id === selectedRecord?.campaignId,
  );

  // VIEW DETAILS
  const handleView = (record: CampaignSupport) => {
    setSelectedRecord(record);
    setViewOpen(true);
  };

  // OPEN UPDATE STATUS DIALOG
  const handleOpenStatus = (record: CampaignSupport) => {
    setSelectedRecord(record);
    setUpdatedStatus(record.paymentStatus);
    setStatusOpen(true);
  };

  // UPDATE PAYMENT STATUS
  const handleUpdateStatus = async () => {
    if (!selectedRecord) return;

    try {
      await dispatch(
        updateCampaignSupportStatusThunk({
          id: selectedRecord.$id,
          paymentStatus: updatedStatus,
        }),
      ).unwrap();

      toast.success("Payment status updated successfully!");

      setStatusOpen(false);
      setSelectedRecord(null);
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Failed to update payment status",
      );
    }
  };

  // OPEN DELETE DIALOG
  const handleOpenDelete = (record: CampaignSupport) => {
    setSelectedRecord(record);
    setDeleteOpen(true);
  };

  // DELETE RECORD
  const handleDelete = async () => {
    if (!selectedRecord) return;

    try {
      await dispatch(
        deleteCampaignSupportThunk(selectedRecord.$id),
      ).unwrap();

      toast.success("Campaign support record deleted successfully!");

      setDeleteOpen(false);
      setSelectedRecord(null);
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Failed to delete campaign support record",
      );
    }
  };

  return (
    <Container maxWidth="xl">

      {/* HEADER */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5">
          Campaign Support Records
        </Typography>

        <Typography variant="body2" color="text.secondary">
          View and manage users who have supported campaigns.
        </Typography>
      </Box>

      {/* SEARCH */}
      <Card
        elevation={0}
        sx={{
          p: 2,
          mb: 3,
          border: "1px solid #E7E5E4",
          borderRadius: 2,
          bgcolor: "#FFFFFF",
        }}
      >
        <TextField
          fullWidth
          size="small"
          placeholder="Search by donor name..."
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            dispatch(setFirstPage());
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              bgcolor: "#FFFFFF",
              "& fieldset": {
                borderColor: "#E7E5E4",
              },
              "&:hover fieldset": {
                borderColor: "#D6D3D1",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#D97706",
              },
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={18} color="#78716C" />
                </InputAdornment>
              ),
            },
          }}
        />
      </Card>

      {/* TABLE */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          border: 1,
          borderColor: "divider",
          borderRadius: 3,
          overflowX: "auto",
        }}
      >
        <Table sx={{ minWidth: 1350 }}>

          <TableHead>
            <TableRow sx={{ bgcolor: "action.hover" }}>
              {[
                "Donor Name",
                "Email",
                "Phone",
                "Campaign",
                "Amount",
                "Message",
                "Payment Status",
                "Support Date",
                "Actions",
              ].map((heading) => (
                <TableCell key={heading} sx={{ fontWeight: 700 }}>
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={9} align="center" sx={{ py: 4 }}>
                  <CircularProgress size={28} />
                </TableCell>
              </TableRow>
            ) : isError ? (
              <TableRow>
                <TableCell colSpan={9} align="center" sx={{ py: 4 }}>
                  <Typography color="error">
                    {isError}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : campaignSupportRecords.length > 0 ? (
              campaignSupportRecords.map((record) => {
                const campaign = campaigns.find(
                  (item) => item.$id === record.campaignId,
                );

                return (
                  <TableRow key={record.$id} hover>

                    <TableCell>
                      {record.donorName}
                    </TableCell>

                    <TableCell>
                      {record.email}
                    </TableCell>

                    <TableCell>
                      {record.phone}
                    </TableCell>

                    <TableCell>
                      {campaign?.title || "Campaign not found"}
                    </TableCell>

                    <TableCell>
                      ₹{record.amount.toLocaleString("en-IN")}
                    </TableCell>

                    <TableCell>
                      {record.message || "No message"}
                    </TableCell>

                    <TableCell>
                      <Chip
                        size="small"
                        label={record.paymentStatus}
                        color={
                          record.paymentStatus === "success"
                            ? "success"
                            : record.paymentStatus === "pending"
                              ? "warning"
                              : "error"
                        }
                        sx={{ textTransform: "capitalize" }}
                      />
                    </TableCell>

                    <TableCell>
                      {new Date(
                        record.$createdAt,
                      ).toLocaleDateString("en-IN")}
                    </TableCell>

                    {/* ACTIONS */}
                    <TableCell>
                      <Box sx={{ display: "flex", gap: 0.5 }}>

                        <Tooltip title="View Details">
                          <IconButton
                            color="primary"
                            size="small"
                            onClick={() => handleView(record)}
                          >
                            <Eye size={18} />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Update Payment Status">
                          <IconButton
                            color="warning"
                            size="small"
                            onClick={() => handleOpenStatus(record)}
                          >
                            <RefreshCw size={18} />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Delete Record">
                          <IconButton
                            color="error"
                            size="small"
                            onClick={() => handleOpenDelete(record)}
                          >
                            <Trash2 size={18} />
                          </IconButton>
                        </Tooltip>

                      </Box>
                    </TableCell>

                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={9} align="center" sx={{ py: 4 }}>
                  <Typography color="text.secondary">
                    No campaign support records found.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>

        </Table>
      </TableContainer>

      {/* PAGINATION */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mt: 2,
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <Select
          size="small"
          value={pagination.limit}
          onChange={(event) =>
            dispatch(setLimit(Number(event.target.value)))
          }
        >
          <MenuItem value={5}>5</MenuItem>
          <MenuItem value={10}>10</MenuItem>
          <MenuItem value={15}>15</MenuItem>
          <MenuItem value={20}>20</MenuItem>
        </Select>

        <Typography variant="body2" color="text.secondary">
          {pagination.page} of {pagination.totalPages} | Result:{" "}
          {pagination.totalItems}
        </Typography>

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            variant="outlined"
            disabled={pagination.page <= 1 || isLoading}
            onClick={() => dispatch(setPrev())}
            sx={{ textTransform: "none" }}
          >
            Prev
          </Button>

          <Button
            variant="outlined"
            disabled={
              pagination.page >= pagination.totalPages || isLoading
            }
            onClick={() => dispatch(setNext())}
            sx={{ textTransform: "none" }}
          >
            Next
          </Button>
        </Box>
      </Box>

      {/* VIEW DETAILS DIALOG */}
      <Dialog
        open={viewOpen}
        onClose={() => {
          setViewOpen(false);
          setSelectedRecord(null);
        }}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          Campaign Support Details
        </DialogTitle>

        <DialogContent dividers>
          {selectedRecord && (
            <Box sx={{ display: "grid", gap: 2 }}>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Donor Name
                </Typography>
                <Typography sx={{fontWeight:600}}>
                  {selectedRecord.donorName}
                </Typography>
              </Box>

              <Divider />

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Email
                </Typography>
                <Typography>
                  {selectedRecord.email}
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Phone
                </Typography>
                <Typography>
                  {selectedRecord.phone}
                </Typography>
              </Box>

              <Divider />

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Campaign
                </Typography>
                <Typography sx={{fontWeight:600}}>
                  {selectedCampaign?.title || "Campaign not found"}
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Amount
                </Typography>
                <Typography sx={{fontWeight:600}}>
                  ₹{selectedRecord.amount.toLocaleString("en-IN")}
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Message
                </Typography>
                <Typography>
                  {selectedRecord.message || "No message provided"}
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Payment Status
                </Typography>
                <Box sx={{ mt: 0.5 }}>
                  <Chip
                    size="small"
                    label={selectedRecord.paymentStatus}
                    color={
                      selectedRecord.paymentStatus === "success"
                        ? "success"
                        : selectedRecord.paymentStatus === "pending"
                          ? "warning"
                          : "error"
                    }
                    sx={{ textTransform: "capitalize" }}
                  />
                </Box>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Support Date
                </Typography>
                <Typography>
                  {new Date(
                    selectedRecord.$createdAt,
                  ).toLocaleString("en-IN")}
                </Typography>
              </Box>

            </Box>
          )}
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => {
              setViewOpen(false);
              setSelectedRecord(null);
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* UPDATE STATUS DIALOG */}
      <Dialog
        open={statusOpen}
        onClose={() => {
          setStatusOpen(false);
          setSelectedRecord(null);
        }}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>
          Update Payment Status
        </DialogTitle>

        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Donor: {selectedRecord?.donorName}
          </Typography>

          <FormControl fullWidth size="small">
            <Select
              value={updatedStatus}
              onChange={(event) =>
                setUpdatedStatus(
                  event.target.value as CampaignSupport["paymentStatus"],
                )
              }
            >
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="success">Success</MenuItem>
              <MenuItem value="failed">Failed</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => {
              setStatusOpen(false);
              setSelectedRecord(null);
            }}
            disabled={isLoading}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleUpdateStatus}
            disabled={
              isLoading ||
              !selectedRecord ||
              updatedStatus === selectedRecord.paymentStatus
            }
            sx={{ textTransform: "none" }}
          >
            {isLoading ? "Updating..." : "Update Status"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* DELETE CONFIRMATION DIALOG */}
      <Dialog
        open={deleteOpen}
        onClose={() => {
          setDeleteOpen(false);
          setSelectedRecord(null);
        }}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>
          Delete Support Record?
        </DialogTitle>

        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Are you sure you want to delete the campaign support record of{" "}
            <strong>{selectedRecord?.donorName}</strong>?

            This action cannot be undone.
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => {
              setDeleteOpen(false);
              setSelectedRecord(null);
            }}
            disabled={isLoading}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            color="error"
            onClick={handleDelete}
            disabled={isLoading || !selectedRecord}
            sx={{ textTransform: "none" }}
          >
            {isLoading ? "Deleting..." : "Delete"}
          </Button>
        </DialogActions>
      </Dialog>

    </Container>
  );
};

export default CampaignSupportTable;
