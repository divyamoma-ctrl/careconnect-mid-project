// import { useEffect, useState } from "react";

// import {
//   Box,
//   Card,
//   Chip,
//   CircularProgress,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogTitle,
//   Button,
//   IconButton,
//   Switch,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TablePagination,
//   TableRow,
//   TextField,
//   Tooltip,
//   Typography,
// } from "@mui/material";

// import { Edit, Trash2, Search, X } from "lucide-react";
// import { toast } from "sonner";

// import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

// import {
//   getOpportunitiesThunk,
//   updateOpportunityThunk,
//   deleteOpportunityThunk,
//   setPrev,
//   setNext,
//   setLimit,
// } from "../../store/slice/opportunityCrud.slice";

// import type { RoleItem } from "../../types/interface/volunteerOpportunity.interface";

// interface OpportunityTableProps {
//   onEdit: (opportunity: RoleItem) => void;
// }

// const OpportunityTable = ({ onEdit }: OpportunityTableProps) => {
//   const dispatch = useAppDispatch();

//   const { opportunities, isLoading, pagination } = useAppSelector(
//     (state) => state.opportunityCrud,
//   );

//   const { role } = useAppSelector((state) => state.auth);

//   const { page, limit, totalItems } = pagination;

//   // LOCAL STATES
//   const [search, setSearch] = useState("");

//   const [deleteDialog, setDeleteDialog] = useState(false);

//   const [selectedOpportunity, setSelectedOpportunity] =
//     useState<RoleItem | null>(null);

//   // GET OPPORTUNITIES
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       dispatch(
//         getOpportunitiesThunk({
//           page,
//           limit,
//           search,
//         }),
//       );
//     }, 400);

//     return () => clearTimeout(timer);
//   }, [dispatch, page, limit, search]);

//   // EDIT OPPORTUNITY
//   const handleEdit = (opportunity: RoleItem) => {
//     onEdit(opportunity);
//   };

//   // CHANGE STATUS
//   const handleStatusChange = async (opportunity: RoleItem) => {
//     try {
//       await dispatch(
//         updateOpportunityThunk({
//           rowId: opportunity.$id,
//           data: {
//             status: !opportunity.status,
//           },
//         }),
//       ).unwrap();

//       toast.success("Opportunity status updated successfully");
//     } catch (error) {
//       const err = error as { message?: string };

//       toast.error(err.message || "Failed to update status");
//     }
//   };

//   // OPEN DELETE DIALOG
//   const handleDeleteClick = (opportunity: RoleItem) => {
//     setSelectedOpportunity(opportunity);
//     setDeleteDialog(true);
//   };

//   // DELETE OPPORTUNITY
//   const handleDelete = async () => {
//     if (!selectedOpportunity) return;

//     try {
//       await dispatch(deleteOpportunityThunk(selectedOpportunity.$id)).unwrap();

//       toast.success("Opportunity deleted successfully");

//       setDeleteDialog(false);
//       setSelectedOpportunity(null);

//       // Move to previous page if the last row was deleted
//       if (opportunities.length === 1 && page > 1) {
//         dispatch(setPrev());
//       }
//     } catch (error) {
//       const err = error as { message?: string };

//       toast.error(err.message || "Failed to delete opportunity");
//     }
//   };

//   return (
//     <Card sx={{ mt: 3, p: 2, borderRadius: 3 }}>
//       {/* HEADER AND SEARCH */}
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           flexWrap: "wrap",
//           gap: 2,
//           mb: 3,
//         }}
//       >
//         <Typography variant="h6">Manage Opportunities</Typography>

//         {/* <TextField
//           size="small"
//           placeholder="Search by title..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           sx={{ width: { xs: "100%", sm: 280 } }}
//           InputProps={{
//             startAdornment: (
//               <Search size={18} style={{ marginRight: 8 }} />
//             ),
//             endAdornment: search && (
//               <IconButton
//                 size="small"
//                 onClick={() => setSearch("")}
//               >
//                 <X size={16} />
//               </IconButton>
//             ),
//           }}
//         /> */}

//         <TextField
//           size="small"
//           placeholder="Search by title..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           sx={{ width: { xs: "100%", sm: 280 } }}
//           slotProps={{
//             input: {
//               startAdornment: <Search size={18} style={{ marginRight: 8 }} />,
//               endAdornment: search ? (
//                 <IconButton size="small" onClick={() => setSearch("")}>
//                   <X size={16} />
//                 </IconButton>
//               ) : null,
//             },
//           }}
//         />
//       </Box>

//       {/* TABLE */}
//       <TableContainer>
//         <Table>
//           <TableHead>
//             <TableRow sx={{ backgroundColor: "#fff8e1" }}>
//               <TableCell>
//                 <b>Title</b>
//               </TableCell>
//               <TableCell>
//                 <b>Category</b>
//               </TableCell>
//               <TableCell>
//                 <b>Type</b>
//               </TableCell>
//               <TableCell>
//                 <b>Compensation</b>
//               </TableCell>
//               <TableCell>
//                 <b>Status</b>
//               </TableCell>
//               <TableCell align="center">
//                 <b>Actions</b>
//               </TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {isLoading ? (
//               <TableRow>
//                 <TableCell colSpan={6} align="center" sx={{ py: 5 }}>
//                   <CircularProgress size={28} />
//                 </TableCell>
//               </TableRow>
//             ) : opportunities.length === 0 ? (
//               <TableRow>
//                 <TableCell colSpan={6} align="center" sx={{ py: 5 }}>
//                   <Typography color="text.secondary">
//                     No opportunities found
//                   </Typography>
//                 </TableCell>
//               </TableRow>
//             ) : (
//               opportunities.map((opportunity) => (
//                 <TableRow key={opportunity.$id} hover>
//                   <TableCell>
//                     <Typography sx={{ fontWeight: 500 }}>
//                       {opportunity.title}
//                     </Typography>
//                   </TableCell>

//                   <TableCell>{opportunity.category}</TableCell>

//                   <TableCell>
//                     <Chip
//                       label={opportunity.type}
//                       size="small"
//                       color={
//                         opportunity.type === "volunteer"
//                           ? "primary"
//                           : "secondary"
//                       }
//                     />
//                   </TableCell>

//                   <TableCell>{opportunity.compensation}</TableCell>


//                   <TableCell>
//                     <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                       {role === "admin" && 
//                       <Switch
//                         size="small"
//                         checked={opportunity.status}
//                         onChange={() => handleStatusChange(opportunity)}
//                       />
//                       }
//                       <Chip
//                         label={opportunity.status ? "Active" : "Inactive"}
//                         size="small"
//                         color={opportunity.status ? "success" : "default"}
//                       />
//                     </Box>
//                   </TableCell>

//                   <TableCell align="center">
//                     <Tooltip title="Edit">
//                       <IconButton
//                         color="primary"
//                         onClick={() => handleEdit(opportunity)}
//                       >
//                         <Edit size={18} />
//                       </IconButton>
//                     </Tooltip>

//                     <Tooltip title="Delete">
//                       <IconButton
//                         color="error"
//                         onClick={() => handleDeleteClick(opportunity)}
//                       >
//                         <Trash2 size={18} />
//                       </IconButton>
//                     </Tooltip>
//                   </TableCell>
//                 </TableRow>
//               ))
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* PAGINATION */}
//       <TablePagination
//         component="div"
//         count={totalItems}
//         page={page - 1}
//         rowsPerPage={limit}
//         onPageChange={(_, newPage) => {
//           if (newPage + 1 > page) {
//             dispatch(setNext());
//           } else {
//             dispatch(setPrev());
//           }
//         }}
//         onRowsPerPageChange={(e) => {
//           dispatch(setLimit(Number(e.target.value)));
//         }}
//         rowsPerPageOptions={[5, 10, 15]}
//       />

//       {/* DELETE CONFIRMATION */}
//       <Dialog
//         open={deleteDialog}
//         onClose={() => setDeleteDialog(false)}
//         maxWidth="xs"
//         fullWidth
//       >
//         <DialogTitle>Delete Opportunity</DialogTitle>

//         <DialogContent>
//           Are you sure you want to delete <b>{selectedOpportunity?.title}</b>?
//         </DialogContent>

//         <DialogActions sx={{ p: 2 }}>
//           <Button onClick={() => setDeleteDialog(false)} color="inherit">
//             Cancel
//           </Button>

//           <Button onClick={handleDelete} color="error" variant="contained">
//             Delete
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Card>
//   );
// };

// export default OpportunityTable;





import { useEffect, useState } from "react";

import {
  Box,
  Card,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  IconButton,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import { Edit, Trash2, Search, X } from "lucide-react";
import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  getOpportunitiesThunk,
  getOpportunityStatsThunk,
  updateOpportunityThunk,
  deleteOpportunityThunk,
  setPrev,
  setNext,
  setLimit,
} from "../../store/slice/opportunityCrud.slice";

import type { RoleItem } from "../../types/interface/volunteerOpportunity.interface";

interface OpportunityTableProps {
  onEdit: (opportunity: RoleItem) => void;
}

const OpportunityTable = ({ onEdit }: OpportunityTableProps) => {
  const dispatch = useAppDispatch();

  const { opportunities, isLoading, pagination } = useAppSelector(
    (state) => state.opportunityCrud,
  );

  const { role } = useAppSelector((state) => state.auth);

  const { page, limit, totalItems } = pagination;

  // LOCAL STATES
  const [search, setSearch] = useState("");

  const [deleteDialog, setDeleteDialog] = useState(false);

  const [selectedOpportunity, setSelectedOpportunity] =
    useState<RoleItem | null>(null);

  // GET OPPORTUNITIES
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(
        getOpportunitiesThunk({
          page,
          limit,
          search,
        }),
      );
    }, 400);

    return () => clearTimeout(timer);
  }, [dispatch, page, limit, search]);

  // EDIT OPPORTUNITY
  const handleEdit = (opportunity: RoleItem) => {
    onEdit(opportunity);
  };

  // CHANGE STATUS
  const handleStatusChange = async (opportunity: RoleItem) => {
    try {
      await dispatch(
        updateOpportunityThunk({
          rowId: opportunity.$id,
          data: {
            status: !opportunity.status,
          },
        }),
      ).unwrap();

      toast.success("Opportunity status updated successfully");

      // REFRESH OPPORTUNITY STATISTICS
      dispatch(getOpportunityStatsThunk());

    } catch (error) {
      const err = error as { message?: string };

      toast.error(err.message || "Failed to update status");
    }
  };

  // OPEN DELETE DIALOG
  const handleDeleteClick = (opportunity: RoleItem) => {
    setSelectedOpportunity(opportunity);
    setDeleteDialog(true);
  };

  // DELETE OPPORTUNITY
  const handleDelete = async () => {
    if (!selectedOpportunity) return;

    try {
      await dispatch(
        deleteOpportunityThunk(selectedOpportunity.$id),
      ).unwrap();

      toast.success("Opportunity deleted successfully");

      // REFRESH OPPORTUNITY STATISTICS
      dispatch(getOpportunityStatsThunk());

      setDeleteDialog(false);
      setSelectedOpportunity(null);

      // MOVE TO PREVIOUS PAGE IF LAST ROW WAS DELETED
      if (opportunities.length === 1 && page > 1) {
        dispatch(setPrev());
      }

    } catch (error) {
      const err = error as { message?: string };

      toast.error(err.message || "Failed to delete opportunity");
    }
  };

  return (
    <Card sx={{ mt: 3, p: 2, borderRadius: 3 }}>
      {/* HEADER AND SEARCH */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 3,
        }}
      >
        <Typography variant="h6">Manage Opportunities</Typography>

        <TextField
          size="small"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ width: { xs: "100%", sm: 280 } }}
          slotProps={{
            input: {
              startAdornment: (
                <Search size={18} style={{ marginRight: 8 }} />
              ),
              endAdornment: search ? (
                <IconButton
                  size="small"
                  onClick={() => setSearch("")}
                >
                  <X size={16} />
                </IconButton>
              ) : null,
            },
          }}
        />
      </Box>

      {/* TABLE */}
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#fff8e1" }}>
              <TableCell>
                <b>Title</b>
              </TableCell>

              <TableCell>
                <b>Category</b>
              </TableCell>

              <TableCell>
                <b>Type</b>
              </TableCell>

              <TableCell>
                <b>Compensation</b>
              </TableCell>

              <TableCell>
                <b>Status</b>
              </TableCell>

              <TableCell align="center">
                <b>Actions</b>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 5 }}>
                  <CircularProgress size={28} />
                </TableCell>
              </TableRow>
            ) : opportunities.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 5 }}>
                  <Typography color="text.secondary">
                    No opportunities found
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              opportunities.map((opportunity) => (
                <TableRow key={opportunity.$id} hover>
                  <TableCell>
                    <Typography sx={{ fontWeight: 500 }}>
                      {opportunity.title}
                    </Typography>
                  </TableCell>

                  <TableCell>{opportunity.category}</TableCell>

                  <TableCell>
                    <Chip
                      label={opportunity.type}
                      size="small"
                      color={
                        opportunity.type === "volunteer"
                          ? "primary"
                          : "secondary"
                      }
                    />
                  </TableCell>

                  <TableCell>{opportunity.compensation}</TableCell>

                  <TableCell>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      {role === "admin" && (
                        <Switch
                          size="small"
                          checked={opportunity.status}
                          onChange={() => handleStatusChange(opportunity)}
                        />
                      )}

                      <Chip
                        label={opportunity.status ? "Active" : "Inactive"}
                        size="small"
                        color={opportunity.status ? "success" : "default"}
                      />
                    </Box>
                  </TableCell>

                  <TableCell align="center">
                    <Tooltip title="Edit">
                      <IconButton
                        color="primary"
                        onClick={() => handleEdit(opportunity)}
                      >
                        <Edit size={18} />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Delete">
                      <IconButton
                        color="error"
                        onClick={() => handleDeleteClick(opportunity)}
                      >
                        <Trash2 size={18} />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* PAGINATION */}
      <TablePagination
        component="div"
        count={totalItems}
        page={page - 1}
        rowsPerPage={limit}
        onPageChange={(_, newPage) => {
          if (newPage + 1 > page) {
            dispatch(setNext());
          } else {
            dispatch(setPrev());
          }
        }}
        onRowsPerPageChange={(e) => {
          dispatch(setLimit(Number(e.target.value)));
        }}
        rowsPerPageOptions={[5, 10, 15]}
      />

      {/* DELETE CONFIRMATION */}
      <Dialog
        open={deleteDialog}
        onClose={() => setDeleteDialog(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Delete Opportunity</DialogTitle>

        <DialogContent>
          Are you sure you want to delete{" "}
          <b>{selectedOpportunity?.title}</b>?
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={() => setDeleteDialog(false)}
            color="inherit"
          >
            Cancel
          </Button>

          <Button
            onClick={handleDelete}
            color="error"
            variant="contained"
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
};

export default OpportunityTable;
