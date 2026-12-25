
// import { useState } from "react";

// import {
//   Box,
//   Button,
//   Card,
//   Chip,
//   Container,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogTitle,
//   IconButton,
//   InputAdornment,
//   MenuItem,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TextField,
//   Typography,
// } from "@mui/material";

// import {
//   Search,
//   Eye,
//   X,
//   Users,
// } from "lucide-react";

// const volunteerApplications = [
//   {
//     id: 1,
//     name: "Ananya Sharma",
//     email: "ananya@gmail.com",
//     phone: "9876543210",
//     roleTitle: "Weekend Child Tutor & Mentor",
//     skills: "Teaching, Communication",
//     availability: "Weekends",
//     message: "I love teaching children and helping them learn.",
//     status: "Pending",
//     appliedOn: "2026-11-14",
//   },
//   {
//     id: 2,
//     name: "Priya Das",
//     email: "priya@gmail.com",
//     phone: "9876543211",
//     roleTitle: "Digital Storyteller & Campaigner",
//     skills: "Content Writing, Social Media",
//     availability: "Flexible",
//     message: "I want to contribute through digital awareness campaigns.",
//     status: "Approved",
//     appliedOn: "2026-11-15",
//   },
//   {
//     id: 3,
//     name: "Riya Sen",
//     email: "riya@gmail.com",
//     phone: "9876543212",
//     roleTitle: "Pro-Bono Legal Counsel",
//     skills: "Legal Research, Documentation",
//     availability: "Weekdays",
//     message:
//       "I am interested in supporting women and children through legal guidance.",
//     status: "Pending",
//     appliedOn: "2026-11-16",
//   },
// ];

// // Application type
// interface VolunteerApplication {
//   id: number;
//   name: string;
//   email: string;
//   phone: string;
//   roleTitle: string;
//   skills: string;
//   availability: string;
//   message: string;
//   status: string;
//   appliedOn: string;
// }

// const VolunteerApplications = () => {
//   const [searchTerm, setSearchTerm] = useState("");

//   const [applications, setApplications] =
//     useState<VolunteerApplication[]>(volunteerApplications);

//   const [selectedApplication, setSelectedApplication] =
//     useState<VolunteerApplication | null>(null);

//   // Search applications
//   const filteredApplications = applications.filter((application) => {
//     return (
//       application.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       application.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       application.roleTitle.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//   });

//   // Open details dialog
//   const handleViewApplication = (
//     application: VolunteerApplication
//   ) => {
//     setSelectedApplication(application);
//   };

//   // Close details dialog
//   const handleCloseDialog = () => {
//     setSelectedApplication(null);
//   };

//   // Change application status
//   const handleStatusChange = (id: number, newStatus: string) => {
//     const updatedApplications = applications.map((application) => {
//       if (application.id === id) {
//         return {
//           ...application,
//           status: newStatus,
//         };
//       }

//       return application;
//     });

//     setApplications(updatedApplications);

//     // Update selected application inside dialog also
//     if (selectedApplication && selectedApplication.id === id) {
//       setSelectedApplication({
//         ...selectedApplication,
//         status: newStatus,
//       });
//     }
//   };

//   // Status color
//   const getStatusColor = (status: string) => {
//     if (status === "Approved") {
//       return "success";
//     }

//     if (status === "Rejected") {
//       return "error";
//     }

//     return "warning";
//   };

//   return (
//     <Container maxWidth="xl" sx={{ py: 3 }}>

//       {/* Page Header */}
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: { xs: "flex-start", sm: "center" },
//           flexDirection: { xs: "column", sm: "row" },
//           gap: 2,
//           mb: 3,
//         }}
//       >
//         <Box>
//           <Typography
//             variant="h5"
//             sx={{ fontWeight: 700, color: "#292524" }}
//           >
//             Volunteer Applications
//           </Typography>

//           <Typography
//             variant="body2"
//             sx={{ color: "#78716C", mt: 0.5 }}
//           >
//             View and manage submitted volunteer applications.
//           </Typography>
//         </Box>

//         <Chip
//           icon={<Users size={16} />}
//           label={`${applications.length} Applications`}
//           sx={{
//             bgcolor: "#FEF3C7",
//             color: "#92400E",
//             fontWeight: 600,
//           }}
//         />
//       </Box>

//       {/* Search */}
//       {/* <Card
//         elevation={0}
//         sx={{
//           p: 2,
//           mb: 3,
//           border: "1px solid #E7E5E4",
//           borderRadius: 2,
//         }}
//       >
//         <TextField
//           fullWidth
//           size="small"
//           placeholder="Search by name, email or volunteer role..."
//           value={searchTerm}
//           onChange={(event) => setSearchTerm(event.target.value)}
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
       
//       </Card> */}


// <Card
//   elevation={0}
//   sx={{
//     p: 2,
//     mb: 3,
//     border: "1px solid #E7E5E4",
//     borderRadius: 2,
//     bgcolor: "#FFFFFF",
//   }}
// >
//   {/* Search TextField here */}
//   <TextField
//   fullWidth
//   size="small"
//   placeholder="Search..."
//   value={searchTerm}
//   onChange={(event) => setSearchTerm(event.target.value)}
//   sx={{
//     "& .MuiOutlinedInput-root": {
//       borderRadius: 2,
//       bgcolor: "#FFFFFF",
//       "& fieldset": {
//         borderColor: "#E7E5E4",
//       },
//       "&:hover fieldset": {
//         borderColor: "#D6D3D1",
//       },
//       "&.Mui-focused fieldset": {
//         borderColor: "#D97706",
//       },
//     },
//   }}
//   slotProps={{
//     input: {
//       startAdornment: (
//         <InputAdornment position="start">
//           <Search size={18} color="#78716C" />
//         </InputAdornment>
//       ),
//     },
//   }}
// />
// </Card>

//       {/* Applications Table */}
//       <TableContainer
//         component={Paper}
//         elevation={0}
//         sx={{
//           border: "1px solid #E7E5E4",
//           borderRadius: 2,
//           overflowX: "auto",
//         }}
//       >
//         <Table sx={{ minWidth: 850 }}>

//           <TableHead>
//             <TableRow sx={{ bgcolor: "action.hover" }}>
//               {[
//                 "Applicant",
//                 "Email",
//                 "Phone",
//                 "Volunteer Role",
//                 "Availability",
//                 "Applied On",
//                 "Status",
//                 "Action",
//               ].map((heading) => (
//                 <TableCell
//                   key={heading}
//                   sx={{
//                     fontWeight: 700,
//                     color: "#44403C",
//                     whiteSpace: "nowrap",
//                   }}
//                 >
//                   {heading}
//                 </TableCell>
//               ))}
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {filteredApplications.length > 0 ? (
//               filteredApplications.map((application) => (
//                 <TableRow key={application.id} hover>

//                   <TableCell>
//                     <Typography
//                       sx={{ fontWeight: 600, color: "#292524" }}
//                     >
//                       {application.name}
//                     </Typography>
//                   </TableCell>

//                   <TableCell>{application.email}</TableCell>

//                   <TableCell>{application.phone}</TableCell>

//                   <TableCell sx={{ minWidth: 190 }}>
//                     {application.roleTitle}
//                   </TableCell>

//                   <TableCell>{application.availability}</TableCell>

//                   <TableCell sx={{ whiteSpace: "nowrap" }}>
//                     {application.appliedOn}
//                   </TableCell>

//                   {/* Change Status */}
//                   <TableCell>
//                     <TextField
//                       select
//                       size="small"
//                       value={application.status}
//                       onChange={(event) =>
//                         handleStatusChange(
//                           application.id,
//                           event.target.value
//                         )
//                       }
//                       sx={{ minWidth: 125 }}
//                     >
//                       <MenuItem value="Pending">Pending</MenuItem>
//                       <MenuItem value="Approved">Approved</MenuItem>
//                       <MenuItem value="Rejected">Rejected</MenuItem>
//                     </TextField>
//                   </TableCell>

//                   {/* View Application */}
//                   <TableCell>
//                     <Button
//                       size="small"
//                       variant="outlined"
//                       startIcon={<Eye size={16} />}
//                       onClick={() =>
//                         handleViewApplication(application)
//                       }
//                       sx={{
//                         textTransform: "none",
//                         borderColor: "#D97706",
//                         color: "#92400E",
//                         "&:hover": {
//                           borderColor: "#B45309",
//                           bgcolor: "#FFFBEB",
//                         },
//                       }}
//                     >
//                       View
//                     </Button>
//                   </TableCell>

//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={8} align="center" sx={{ py: 5 }}>
//                   <Typography color="text.secondary">
//                     No volunteer applications found.
//                   </Typography>
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>

//         </Table>
//       </TableContainer>

//       {/* Application Details Dialog */}
//       <Dialog
//         open={selectedApplication !== null}
//         onClose={handleCloseDialog}
//         fullWidth
//         maxWidth="sm"
//       >
//         <DialogTitle
//           sx={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             fontWeight: 700,
//           }}
//         >
//           Application Details

//           <IconButton onClick={handleCloseDialog} size="small">
//             <X size={20} />
//           </IconButton>
//         </DialogTitle>

//         <DialogContent dividers>
//           {selectedApplication && (
//             <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>

//               <Box>
//                 <Typography variant="caption" color="text.secondary">
//                   Applicant Name
//                 </Typography>
//                 <Typography variant="h6">
//                   {selectedApplication.name}
//                 </Typography>
//               </Box>

//               <Box>
//                 <Typography variant="caption" color="text.secondary">
//                   Email Address
//                 </Typography>
//                 <Typography variant="h6">
//                   {selectedApplication.email}
//                 </Typography>
//               </Box>

//               <Box>
//                 <Typography variant="caption" color="text.secondary">
//                   Phone Number
//                 </Typography>
//                 <Typography variant="h6">
//                   {selectedApplication.phone}
//                 </Typography>
//               </Box>

//               <Box>
//                 <Typography variant="caption" color="text.secondary">
//                   Applied Volunteer Role
//                 </Typography>
//                 <Typography variant="h6">
//                   {selectedApplication.roleTitle}
//                 </Typography>
//               </Box>

//               <Box>
//                 <Typography variant="caption" color="text.secondary">
//                   Skills
//                 </Typography>
//                 <Typography variant="h6">
//                   {selectedApplication.skills || "Not provided"}
//                 </Typography>
//               </Box>

//               <Box>
//                 <Typography variant="caption" color="text.secondary">
//                   Availability
//                 </Typography>
//                 <Typography variant="h6">
//                   {selectedApplication.availability}
//                 </Typography>
//               </Box>

//               <Box>
//                 <Typography variant="caption" color="text.secondary">
//                   Why do you want to volunteer?
//                 </Typography>
//                 <Typography sx={{ lineHeight: 1.7 }}>
//                   {selectedApplication.message}
//                 </Typography>
//               </Box>

//               <Box>
//                 <Typography variant="caption" color="text.secondary">
//                   Application Status
//                 </Typography>
//                 <Box sx={{ mt: 0.5 }}>
//                   <Chip
//                     label={selectedApplication.status}
//                     color={getStatusColor(selectedApplication.status)}
//                     size="small"
//                   />
//                 </Box>
//               </Box>

//               <Box>
//                 <Typography variant="caption" color="text.secondary">
//                   Applied On
//                 </Typography>
//                 <Typography variant="h6">
//                   {selectedApplication.appliedOn}
//                 </Typography>
//               </Box>

//             </Box>
//           )}
//         </DialogContent>

//         <DialogActions sx={{ p: 2 }}>
//           <Button
//             onClick={handleCloseDialog}
//             variant="contained"
//             sx={{
//               bgcolor: "#D97706",
//               textTransform: "none",
//               "&:hover": { bgcolor: "#B45309" },
//             }}
//           >
//             Close
//           </Button>
//         </DialogActions>
//       </Dialog>

//     </Container>
//   );
// };

// export default VolunteerApplications;





import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Card,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import {
  Search,
  Eye,
  X,
  Users,
  Trash2,
  XCircle,
  CheckCircle2,
  Clock,
  FileText,
} from "lucide-react";

import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import type {
  OpportunityApplication,
} from "../../types/interface/opportunityApplication.interface";

import {
  getOpportunityApplicationsThunk,
  updateOpportunityApplicationStatusThunk,
  deleteOpportunityApplicationThunk,
  setPrev,
  setNext,
  setLimit,
} from "../../store/slice/opportunityApplicationCrud.slice";


const VolunteerApplications = () => {
  const dispatch = useAppDispatch();

  // GET APPLICATION STATE

  const {
    applications,
    isLoading,
    isError,
    error,
    page,
    limit,
    total,
  } = useAppSelector(
    (state) => state.opportunityApplicationCrud
  );

  // GET OPPORTUNITIES

  const opportunities = useAppSelector(
    (state) => state.opportunityCrud.opportunities
  );

  // LOCAL STATES

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedApplication, setSelectedApplication] =
    useState<OpportunityApplication | null>(null);

  // FETCH APPLICATIONS

  useEffect(() => {
    dispatch(
      getOpportunityApplicationsThunk({
        page,
        limit,
      })
    );
  }, [dispatch, page, limit]);

  // GET OPPORTUNITY TITLE

  const getOpportunityTitle = (opportunityId: string) => {
    const opportunity = opportunities.find(
      (item) => item.$id === opportunityId
    );

    return opportunity
      ? opportunity.title
      : "Opportunity not found";
  };

  // SEARCH APPLICATIONS

  const filteredApplications = applications.filter(
    (application) => {
      const opportunityTitle = getOpportunityTitle(
        application.opportunityId
      );

      const search = searchTerm.toLowerCase();

      return (
        application.name.toLowerCase().includes(search) ||
        application.email.toLowerCase().includes(search) ||
        application.phone.toLowerCase().includes(search) ||
        opportunityTitle.toLowerCase().includes(search)
      );
    }
  );

  // VIEW APPLICATION DETAILS

  const handleViewApplication = (
    application: OpportunityApplication
  ) => {
    setSelectedApplication(application);
  };

  // CLOSE DETAILS DIALOG

  const handleCloseDialog = () => {
    setSelectedApplication(null);
  };

  // UPDATE APPLICATION STATUS

  const handleStatusChange = async (
    rowId: string,
    newStatus:
      | "pending"
      | "reviewed"
      | "accepted"
      | "rejected"
  ) => {
    try {
      await dispatch(
        updateOpportunityApplicationStatusThunk({
          rowId,
          status: newStatus,
        })
      ).unwrap();

      toast.success(
        "Application status updated successfully"
      );

      if (selectedApplication?.$id === rowId) {
        setSelectedApplication({
          ...selectedApplication,
          status: newStatus,
        });
      }
    } catch (error) {
      toast.error(
        "Failed to update application status"
      );
    }
  };

  // DELETE APPLICATION

  const handleDeleteApplication = async (
    rowId: string
  ) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {
      await dispatch(
        deleteOpportunityApplicationThunk(rowId)
      ).unwrap();

      toast.success(
        "Application deleted successfully"
      );

      if (selectedApplication?.$id === rowId) {
        setSelectedApplication(null);
      }

      // If the last item on a page was deleted,
      // go to the previous page when possible.
      if (applications.length === 1 && page > 1) {
        dispatch(setPrev());
      }
    } catch (error) {
      toast.error(
        "Failed to delete application"
      );
    }
  };

  // STATUS COLOR

  const getStatusColor = (
    status: string
  ): "warning" | "info" | "success" | "error" => {
    if (status === "accepted") {
      return "success";
    }

    if (status === "rejected") {
      return "error";
    }

    if (status === "reviewed") {
      return "info";
    }

    return "warning";
  };

  // FORMAT DATE

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN");
  };


  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>

      {/* PAGE HEADER */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: {
            xs: "flex-start",
            sm: "center",
          },
          flexDirection: {
            xs: "column",
            sm: "row",
          },
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: "#292524",
                  // fontFamily: "Fredoka",
            }}
          >
            Volunteer Applications
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#78716C",
              mt: 0.5,
            }}
          >
            View and manage submitted volunteer applications.
          </Typography>
        </Box>

        <Chip
          icon={<Users size={16} />}
          label={`${total} Applications`}
          sx={{
            bgcolor: "#FEF3C7",
            color: "#92400E",
            fontWeight: 600,
          }}
        />
      </Box>


     


{/* SUMMARY CARDS */}

<Box
  sx={{
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      sm: "repeat(2, 1fr)",
      lg: "repeat(4, 1fr)",
    },
    gap: 2,
    mb: 3,
  }}
>
  {[
    {
      title: "Total Applications",
      value: total,
      icon: <FileText size={22} />,
      gradient: "linear-gradient(135deg, #FFF8E7 0%, #F5DFA8 100%)",
      color: "#9A6700",
    },
    {
      title: "Pending",
      value: applications.filter(
        (item) => item.status === "pending"
      ).length,
      icon: <Clock size={22} />,
      gradient: "linear-gradient(135deg, #FEFCE8 0%, #FDE68A 100%)",
      color: "#A16207",
    },
    {
      title: "Accepted",
      value: applications.filter(
        (item) => item.status === "accepted"
      ).length,
      icon: <CheckCircle2 size={22} />,
      gradient: "linear-gradient(135deg, #F0FDF4 0%, #BBF7D0 100%)",
      color: "#15803D",
    },
    {
      title: "Rejected",
      value: applications.filter(
        (item) => item.status === "rejected"
      ).length,
      icon: <XCircle size={22} />,
      gradient: "linear-gradient(135deg, #FFF1F2 0%, #FECDD3 100%)",
      color: "#BE123C",
    },
  ].map((item) => (
    <Card
      key={item.title}
      elevation={0}
      sx={{
        p: 2.5,
        borderRadius: 3,
        background: item.gradient,
        border: "1px solid rgba(0,0,0,0.04)",
      }}
    >
      <Box sx={{ color: item.color, mb: 1 }}>
        {item.icon}
      </Box>

      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          color: "#292524",
        }}
      >
        {item.value}
      </Typography>

      <Typography
        variant="body2"
        sx={{
          color: "#57534E",
          mt: 0.5,
          fontWeight: 600,
        }}
      >
        {item.title}
      </Typography>

      <Typography
        variant="caption"
        sx={{ color: "#78716C" }}
      >
        {item.title === "Total Applications"
          ? "All applications"
          : "Current page"}
      </Typography>
    </Card>
  ))}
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
          placeholder="Search by name, email, phone or volunteer role..."
          value={searchTerm}
          onChange={(event) =>
            setSearchTerm(event.target.value)
          }
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search
                    size={18}
                    color="#78716C"
                  />
                </InputAdornment>
              ),
            },
          }}
        />
      </Card>


      {/* APPLICATIONS TABLE */}

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          border: "1px solid #E7E5E4",
          borderRadius: 2,
          overflowX: "auto",
        }}
      >
        <Table sx={{ minWidth: 1000 }}>

          <TableHead>
            <TableRow sx={{ bgcolor: "action.hover" }}>
              {[
                "Applicant",
                "Email",
                "Phone",
                "Volunteer Role",
                "Availability",
                "Applied On",
                "Status",
                "Action",
              ].map((heading) => (
                <TableCell
                  key={heading}
                  sx={{
                    fontWeight: 700,
                    color: "#44403C",
                    whiteSpace: "nowrap",
                  }}
                >
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>


          <TableBody>

            {isLoading ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  align="center"
                  sx={{ py: 5 }}
                >
                  Loading applications...
                </TableCell>
              </TableRow>
            ) : isError ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  align="center"
                  sx={{ py: 5 }}
                >
                  {error || "Something went wrong"}
                </TableCell>
              </TableRow>
            ) : filteredApplications.length > 0 ? (

              filteredApplications.map((application) => (

                <TableRow
                  key={application.$id}
                  hover
                >

                  {/* APPLICANT */}

                  <TableCell>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        color: "#292524",
                      }}
                    >
                      {application.name}
                    </Typography>
                  </TableCell>

                  {/* EMAIL */}

                  <TableCell>
                    {application.email}
                  </TableCell>

                  {/* PHONE */}

                  <TableCell>
                    {application.phone}
                  </TableCell>

                  {/* OPPORTUNITY */}

                  <TableCell sx={{ minWidth: 190 }}>
                    {getOpportunityTitle(
                      application.opportunityId
                    )}
                  </TableCell>

                  {/* AVAILABILITY */}

                  <TableCell>
                    {application.availability}
                  </TableCell>

                  {/* APPLIED DATE */}

                  <TableCell sx={{ whiteSpace: "nowrap" }}>
                    {formatDate(application.$createdAt)}
                  </TableCell>

                  {/* STATUS */}

                  <TableCell>
                    <TextField
                      select
                      size="small"
                      value={application.status}
                      onChange={(event) =>
                        handleStatusChange(
                          application.$id,
                          event.target.value as
                            | "pending"
                            | "reviewed"
                            | "accepted"
                            | "rejected"
                        )
                      }
                      sx={{ minWidth: 125 }}
                    >
                      <MenuItem value="pending">
                        Pending
                      </MenuItem>

                      <MenuItem value="reviewed">
                        Reviewed
                      </MenuItem>

                      <MenuItem value="accepted">
                        Accepted
                      </MenuItem>

                      <MenuItem value="rejected">
                        Rejected
                      </MenuItem>
                    </TextField>
                  </TableCell>

                  {/* ACTIONS */}

                  <TableCell>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<Eye size={16} />}
                        onClick={() =>
                          handleViewApplication(application)
                        }
                        sx={{
                          textTransform: "none",
                          borderColor: "#D97706",
                          color: "#92400E",
                          "&:hover": {
                            borderColor: "#B45309",
                            bgcolor: "#FFFBEB",
                          },
                        }}
                      >
                        View
                      </Button>

                      <IconButton
                        size="small"
                        color="error"
                        onClick={() =>
                          handleDeleteApplication(
                            application.$id
                          )
                        }
                      >
                        <Trash2 size={17} />
                      </IconButton>
                    </Box>
                  </TableCell>

                </TableRow>

              ))

            ) : (

              <TableRow>
                <TableCell
                  colSpan={8}
                  align="center"
                  sx={{ py: 5 }}
                >
                  <Typography color="text.secondary">
                    No volunteer applications found.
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
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mt: 2,
        }}
      >
        <Typography variant="body2">
          {total === 0
            ? "0 applications"
            : `${(page - 1) * limit + 1}–${Math.min(
                page * limit,
                total
              )} of ${total}`}
        </Typography>

        <TextField
          select
          size="small"
          value={limit}
          onChange={(event) =>
            dispatch(setLimit(Number(event.target.value)))
          }
          sx={{ width: 80 }}
        >
          {[5, 10, 15, 20].map((value) => (
            <MenuItem key={value} value={value}>
              {value}
            </MenuItem>
          ))}
        </TextField>

        <Button
          disabled={page === 1}
          onClick={() => dispatch(setPrev())}
        >
          Previous
        </Button>

        <Button
          disabled={page * limit >= total}
          onClick={() => dispatch(setNext())}
        >
          Next
        </Button>
      </Box>


      {/* APPLICATION DETAILS DIALOG */}

      <Dialog
        open={selectedApplication !== null}
        onClose={handleCloseDialog}
        fullWidth
        maxWidth="sm"
      >

        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontWeight: 700,
          }}
        >
          Application Details

          <IconButton
            onClick={handleCloseDialog}
            size="small"
          >
            <X size={20} />
          </IconButton>
        </DialogTitle>


        <DialogContent dividers>

          {selectedApplication && (

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Applicant Name
                </Typography>

                <Typography variant="h6">
                  {selectedApplication.name}
                </Typography>
              </Box>


              <Box>
                <Typography variant="caption" color="text.secondary">
                  Email Address
                </Typography>

                <Typography variant="body1">
                  {selectedApplication.email}
                </Typography>
              </Box>


              <Box>
                <Typography variant="caption" color="text.secondary">
                  Phone Number
                </Typography>

                <Typography variant="body1">
                  {selectedApplication.phone}
                </Typography>
              </Box>


              <Box>
                <Typography variant="caption" color="text.secondary">
                  Applied Volunteer Role
                </Typography>

                <Typography variant="body1">
                  {getOpportunityTitle(
                    selectedApplication.opportunityId
                  )}
                </Typography>
              </Box>


              <Box>
                <Typography variant="caption" color="text.secondary">
                  Skills
                </Typography>

                <Typography variant="body1">
                  {selectedApplication.skills || "Not provided"}
                </Typography>
              </Box>


              <Box>
                <Typography variant="caption" color="text.secondary">
                  Availability
                </Typography>

                <Typography variant="body1">
                  {selectedApplication.availability}
                </Typography>
              </Box>


              <Box>
                <Typography variant="caption" color="text.secondary">
                  Why do you want to volunteer?
                </Typography>

                <Typography sx={{ lineHeight: 1.7 }}>
                  {selectedApplication.message || "Not provided"}
                </Typography>
              </Box>


              <Box>
                <Typography variant="caption" color="text.secondary">
                  Application Status
                </Typography>

                <Box sx={{ mt: 0.5 }}>
                  <Chip
                    label={selectedApplication.status}
                    color={getStatusColor(
                      selectedApplication.status
                    )}
                    size="small"
                  />
                </Box>
              </Box>


              <Box>
                <Typography variant="caption" color="text.secondary">
                  Applied On
                </Typography>

                <Typography variant="body1">
                  {formatDate(selectedApplication.$createdAt)}
                </Typography>
              </Box>

            </Box>

          )}

        </DialogContent>


        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={handleCloseDialog}
            variant="contained"
            sx={{
              bgcolor: "#D97706",
              textTransform: "none",
              "&:hover": {
                bgcolor: "#B45309",
              },
            }}
          >
            Close
          </Button>
        </DialogActions>

      </Dialog>

    </Container>
  );
};

export default VolunteerApplications;
