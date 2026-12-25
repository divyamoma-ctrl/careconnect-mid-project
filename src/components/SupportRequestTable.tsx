



import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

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
  // Link,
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
  Settings2,
  Trash2,
  FileText,
  ExternalLink,
  CheckCircle2,
  Clock,
} from "lucide-react";

import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../hooks/useRedux";

import {
  getSupportRequestsThunk,
  getSupportRequestByIdThunk,
  updateSupportRequestThunk,
  deleteSupportRequestThunk,
  setSupportRequestPage,
  setSupportRequestLimit,
  setSupportRequestSearch,
  clearSelectedSupportRequest,
} from "../store/slice/supportRequestCrud.slice";

import {
  getSupportDocumentView,
} from "../services/helper/api-functions/supportRequest.function";

import type {
  SupportRequest,
  UpdateSupportRequestPayload,
} from "../types/interface/supportRequest.interface";

// FORM INTERFACE

interface ManageSupportCaseFormValues {
  status: SupportRequest["status"];
  priority: SupportRequest["priority"];
  adminNotes: string;
  resolutionNotes: string;
  publicUpdate: string;
}

const SupportRequestTable = () => {
  const dispatch = useAppDispatch();

  // REDUX STATE

  const {
    isLoading,
    isError,
    errorMessage,
    supportRequests,
    selectedSupportRequest,
    search,
    viewOpen,
    manageOpen,
    deleteOpen,
    page,
    limit,
    totalItems,
    totalPages,
  } = useAppSelector((state) => state.supportRequest);

//   const adminId = useAppSelector(
//   (state) => state.auth.user?.$id,
// );----------------------------------------impliment later when volunteer assignment will do

  // REACT HOOK FORM

  const {
    control,
    handleSubmit,
    reset,
  } = useForm<ManageSupportCaseFormValues>({
    defaultValues: {
      status: "submitted",
      priority: "medium",
      adminNotes: "",
      resolutionNotes: "",
      publicUpdate: "",
    },
  });

  // FETCH SUPPORT REQUESTS

  useEffect(() => {
    dispatch(
      getSupportRequestsThunk({
        page,
        limit,
      }),
    );
  }, [dispatch, page, limit]);

  // VIEW DETAILS

  const handleView = async (request: SupportRequest) => {
    try {
      await dispatch(
        getSupportRequestByIdThunk(request.$id),
      ).unwrap();

      dispatch({ type: "supportRequest/setViewSupportDialog", payload: true });
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Failed to fetch support request details",
      );
    }
  };

  // OPEN MANAGE DIALOG

  const handleOpenManage = async (request: SupportRequest) => {
    try {
      const result = await dispatch(
        getSupportRequestByIdThunk(request.$id),
      ).unwrap();

      reset({
        status: result.status,
        priority: result.priority,
        adminNotes: result.adminNotes ?? "",
        resolutionNotes: result.resolutionNotes ?? "",
        publicUpdate: result.publicUpdate ?? "",
      });

      dispatch({ type: "supportRequest/setManageSupportDialog", payload: true });
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Failed to fetch support request details",
      );
    }
  };

  // UPDATE SUPPORT CASE

  const handleUpdateCase = async (
    values: ManageSupportCaseFormValues,
  ) => {
    if (!selectedSupportRequest) return;

    const updateData: UpdateSupportRequestPayload = {
      status: values.status,
      priority: values.priority,
      adminNotes: values.adminNotes.trim() || null,
      resolutionNotes: values.resolutionNotes.trim() || null,
      publicUpdate: values.publicUpdate.trim() || null,
    };

    try {
      await dispatch(
        updateSupportRequestThunk({
          id: selectedSupportRequest.$id,
          data: updateData,
        }),
      ).unwrap();

      toast.success("Support case updated successfully!");

      dispatch(clearSelectedSupportRequest());
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Failed to update support case",
      );
    }
  };

  // OPEN DELETE DIALOG

  const handleOpenDelete = async (request: SupportRequest) => {
    try {
      await dispatch(
        getSupportRequestByIdThunk(request.$id),
      ).unwrap();

      dispatch({ type: "supportRequest/setDeleteSupportDialog", payload: true });
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Failed to fetch support request",
      );
    }
  };

  // DELETE SUPPORT REQUEST

  const handleDelete = async () => {
    if (!selectedSupportRequest) return;

    try {
      await dispatch(
        deleteSupportRequestThunk(selectedSupportRequest.$id),
      ).unwrap();

      toast.success("Support request deleted successfully!");

      dispatch(clearSelectedSupportRequest());
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Failed to delete support request",
      );
    }
  };

  // STATUS COLOR

  const getStatusColor = (
    status: SupportRequest["status"],
  ) => {
    switch (status) {
      case "resolved":
      case "closed":
        return "success";

      case "rejected":
        return "error";

      case "assigned":
      case "in_progress":
        return "info";

      case "on_hold":
      case "information_required":
        return "warning";

      default:
        return "default";
    }
  };

  // PRIORITY COLOR

  const getPriorityColor = (
    priority: SupportRequest["priority"],
  ) => {
    switch (priority) {
      case "critical":
        return "error";

      case "high":
        return "warning";

      case "medium":
        return "info";

      default:
        return "default";
    }
  };

  // FORMAT STATUS

  const formatStatus = (status: string) => {
    return status
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  // FILTER SUPPORT REQUESTS

  const filteredRequests = supportRequests.filter((request) => {
    const searchValue = search.toLowerCase().trim();

    return (
      request.beneficiaryName
        ?.toLowerCase()
        .includes(searchValue) ||
      request.subject.toLowerCase().includes(searchValue) ||
      request.category.toLowerCase().includes(searchValue)
    );
  });

  return (
    <Container maxWidth="xl">

      {/* HEADER */}

      <Box sx={{ mb: 3 }}>
        {/* <Typography
          variant="h5"
          sx={{ fontWeight: 700 }}
        >
          Support Requests
        </Typography> */}

        <Typography variant="body2" color="text.secondary">
          View and manage women support and child welfare requests.
        </Typography>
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
      title: "Total Requests",
      value: totalItems,
      icon: <FileText size={22} />,
      gradient: "linear-gradient(135deg, #FFF7ED 0%, #FED7AA 100%)",
      color: "#C2410C",
    },
    {
      title: "Pending",
      value: supportRequests.filter(
        (item) =>
          ["submitted", "under_review", "information_required"].includes(
            item.status,
          ),
      ).length,
      icon: <Clock size={22} />,
      gradient: "linear-gradient(135deg, #FEFCE8 0%, #FDE68A 100%)",
      color: "#A16207",
    },
    {
      title: "Resolved",
      value: supportRequests.filter(
        (item) => item.status === "resolved" || item.status === "closed",
      ).length,
      icon: <CheckCircle2 size={22} />,
      gradient: "linear-gradient(135deg, #F0FDF4 0%, #BBF7D0 100%)",
      color: "#15803D",
    },
    {
      title: "In Progress",
      value: supportRequests.filter(
        (item) => item.status === "in_progress",
      ).length,
      icon: <Settings2 size={22} />,
      gradient: "linear-gradient(135deg, #EFF6FF 0%, #BFDBFE 100%)",
      color: "#2563EB",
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
        sx={{ fontWeight: 700, color: "#292524" }}
      >
        {item.value}
      </Typography>

      <Typography
        variant="body2"
        sx={{ color: "#57534E", mt: 0.5, fontWeight: 600 }}
      >
        {item.title}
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
          placeholder="Search by beneficiary name or subject..."
          value={search}
          onChange={(event) =>
            dispatch(setSupportRequestSearch(event.target.value))
          }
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
                "Beneficiary",
                "Support Type",
                "Category",
                "Subject",
                "Priority",
                "Status",
                "Documents",
                "Request Date",
                "Actions",
              ].map((heading) => (
                <TableCell
                  key={heading}
                  sx={{ fontWeight: 700, whiteSpace: "nowrap" }}
                >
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
                    {errorMessage || "Something went wrong."}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : filteredRequests.length > 0 ? (
              filteredRequests.map((request) => (
                <TableRow key={request.$id} hover>

                  <TableCell>
                    {request.beneficiaryName || "Not specified"}
                  </TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={
                        request.supportType === "women"
                          ? "Women Support"
                          : "Child Welfare"
                      }
                    />
                  </TableCell>

                  <TableCell>
                    {request.category}
                  </TableCell>

                  <TableCell>
                    {request.subject}
                  </TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={formatStatus(request.priority)}
                      color={getPriorityColor(request.priority)}
                    />
                  </TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={formatStatus(request.status)}
                      color={getStatusColor(request.status)}
                    />
                  </TableCell>

                  {/* DOCUMENT COUNT */}

                  <TableCell>
                    <Chip
                      size="small"
                      icon={<FileText size={14} />}
                      label={`${request.attachments?.length ?? 0} Files`}
                      color={
                        request.attachments?.length
                          ? "info"
                          : "default"
                      }
                      variant="outlined"
                    />
                  </TableCell>

                  <TableCell>
                    {new Date(
                      request.$createdAt,
                    ).toLocaleDateString("en-IN")}
                  </TableCell>

                  {/* ACTIONS */}

                  <TableCell>
                    <Box sx={{ display: "flex", gap: 0.5 }}>

                      <Tooltip title="View Details">
                        <IconButton
                          color="primary"
                          size="small"
                          onClick={() => handleView(request)}
                        >
                          <Eye size={18} />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Manage Support Case">
                        <IconButton
                          color="warning"
                          size="small"
                          onClick={() => handleOpenManage(request)}
                        >
                          <Settings2 size={18} />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Delete Support Request">
                        <IconButton
                          color="error"
                          size="small"
                          onClick={() => handleOpenDelete(request)}
                        >
                          <Trash2 size={18} />
                        </IconButton>
                      </Tooltip>

                    </Box>
                  </TableCell>

                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={9} align="center" sx={{ py: 4 }}>
                  <Typography color="text.secondary">
                    No support requests found.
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
          value={limit}
          onChange={(event) =>
            dispatch(setSupportRequestLimit(Number(event.target.value)))
          }
        >
          <MenuItem value={5}>5</MenuItem>
          <MenuItem value={10}>10</MenuItem>
          <MenuItem value={15}>15</MenuItem>
          <MenuItem value={20}>20</MenuItem>
        </Select>

        <Typography variant="body2" color="text.secondary">
          {page} of {totalPages} | Result: {totalItems}
        </Typography>

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            variant="outlined"
            disabled={page <= 1 || isLoading}
            onClick={() =>
              dispatch(setSupportRequestPage(page - 1))
            }
            sx={{ textTransform: "none" }}
          >
            Prev
          </Button>

          <Button
            variant="outlined"
            disabled={page >= totalPages || isLoading || totalPages === 0}
            onClick={() =>
              dispatch(setSupportRequestPage(page + 1))
            }
            sx={{ textTransform: "none" }}
          >
            Next
          </Button>
        </Box>
      </Box>

      {/* VIEW DETAILS DIALOG */}

      <Dialog
        open={viewOpen}
        onClose={() => dispatch(clearSelectedSupportRequest())}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle sx={{ fontWeight: 700 }}>
          Support Request Details
        </DialogTitle>

        <DialogContent dividers>
          {selectedSupportRequest && (
            <Box sx={{ display: "grid", gap: 2 }}>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Subject
                </Typography>
                <Typography sx={{ fontWeight: 600 }}>
                  {selectedSupportRequest.subject}
                </Typography>
              </Box>

              <Divider />

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Requester ID
                </Typography>
                <Typography>
                  {selectedSupportRequest.userId}
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Request For
                </Typography>
                <Typography>
                  {selectedSupportRequest.requestFor === "self"
                    ? "Self"
                    : "Someone else"}
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Beneficiary Name
                </Typography>
                <Typography sx={{ fontWeight: 600 }}>
                  {selectedSupportRequest.beneficiaryName || "Not specified"}
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Beneficiary Phone
                </Typography>
                <Typography>
                  {selectedSupportRequest.beneficiaryPhone || "Not provided"}
                </Typography>
              </Box>

              <Divider />

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Support Type
                </Typography>
                <Typography>
                  {selectedSupportRequest.supportType === "women"
                    ? "Women Support"
                    : "Child Welfare"}
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Category
                </Typography>
                <Typography>
                  {selectedSupportRequest.category}
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Location
                </Typography>
                <Typography>
                  {selectedSupportRequest.location || "Not provided"}
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Description
                </Typography>
                <Typography sx={{ whiteSpace: "pre-wrap" }}>
                  {selectedSupportRequest.message}
                </Typography>
              </Box>

              <Divider />

              {/* SUPPORTING DOCUMENTS */}

              <Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 1,
                  }}
                >
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 700 }}
                  >
                    Supporting Documents
                  </Typography>

                  <Chip
                    size="small"
                    label={`${selectedSupportRequest.attachments?.length ?? 0} Files`}
                    color="info"
                    variant="outlined"
                  />
                </Box>

                {selectedSupportRequest.attachments?.length ? (
                  <Box sx={{ display: "grid", gap: 1 }}>
                    {selectedSupportRequest.attachments.map((attachment) => (
                      <Box
                        key={attachment.fileId}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 1,
                          p: 1.5,
                          border: "1px solid",
                          borderColor: "divider",
                          borderRadius: 2,
                          bgcolor: "action.hover",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            minWidth: 0,
                          }}
                        >
                          <FileText
                            size={22}
                            color="#A16207"
                          />

                          <Box sx={{ minWidth: 0 }}>
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 600 }}
                              noWrap
                            >
                              {attachment.fileName}
                            </Typography>

                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              {attachment.mimeType} ·{" "}
                              {(attachment.size / (1024 * 1024)).toFixed(2)} MB
                            </Typography>
                          </Box>
                        </Box>

                        <Tooltip title="Open Document">
                          <IconButton
                            component="a"
                            href={getSupportDocumentView(attachment.fileId)}
                            target="_blank"
                            rel="noopener noreferrer"
                            size="small"
                            color="primary"
                            aria-label={`Open ${attachment.fileName}`}
                          >
                            <ExternalLink size={18} />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    ))}
                  </Box>
                ) : (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      p: 1.5,
                      bgcolor: "action.hover",
                      borderRadius: 2,
                    }}
                  >
                    No supporting documents uploaded.
                  </Typography>
                )}
              </Box>

              <Divider />

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Priority
                </Typography>
                <Box sx={{ mt: 0.5 }}>
                  <Chip
                    size="small"
                    label={formatStatus(selectedSupportRequest.priority)}
                    color={getPriorityColor(selectedSupportRequest.priority)}
                  />
                </Box>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Status
                </Typography>
                <Box sx={{ mt: 0.5 }}>
                  <Chip
                    size="small"
                    label={formatStatus(selectedSupportRequest.status)}
                    color={getStatusColor(selectedSupportRequest.status)}
                  />
                </Box>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Admin Notes
                </Typography>
                <Typography sx={{ whiteSpace: "pre-wrap" }}>
                  {selectedSupportRequest.adminNotes || "No admin notes"}
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Resolution Notes
                </Typography>
                <Typography sx={{ whiteSpace: "pre-wrap" }}>
                  {selectedSupportRequest.resolutionNotes || "No resolution notes"}
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Public Update
                </Typography>
                <Typography sx={{ whiteSpace: "pre-wrap" }}>
                  {selectedSupportRequest.publicUpdate || "No public update"}
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Request Date
                </Typography>
                <Typography>
                  {new Date(
                    selectedSupportRequest.$createdAt,
                  ).toLocaleString("en-IN")}
                </Typography>
              </Box>

            </Box>
          )}
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => dispatch(clearSelectedSupportRequest())}
            sx={{ textTransform: "none" }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* MANAGE SUPPORT CASE DIALOG */}

      <Dialog
        open={manageOpen}
        onClose={() => dispatch(clearSelectedSupportRequest())}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle sx={{ fontWeight: 700 }}>
          Manage Support Case
        </DialogTitle>

        <DialogContent dividers>
          {selectedSupportRequest && (
            <Box sx={{ display: "grid", gap: 2, pt: 1 }}>

              <Typography variant="body2" color="text.secondary">
                Beneficiary: {selectedSupportRequest.beneficiaryName || "Not specified"}
              </Typography>

              <Divider />

              <Box>
                <Typography variant="body2" sx={{ mb: 1, fontWeight: 600 }}>
                  Priority
                </Typography>

                <Controller
                  name="priority"
                  control={control}
                  render={({ field }) => (
                    <FormControl fullWidth size="small">
                      <Select {...field}>
                        <MenuItem value="low">Low</MenuItem>
                        <MenuItem value="medium">Medium</MenuItem>
                        <MenuItem value="high">High</MenuItem>
                        <MenuItem value="critical">Critical</MenuItem>
                      </Select>
                    </FormControl>
                  )}
                />
              </Box>

              <Box>
                <Typography variant="body2" sx={{ mb: 1, fontWeight: 600 }}>
                  Case Status
                </Typography>

                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => (
                    <FormControl fullWidth size="small">
                      <Select {...field}>
                        <MenuItem value="submitted">Submitted</MenuItem>
                        <MenuItem value="under_review">Under Review</MenuItem>
                        <MenuItem value="information_required">Information Required</MenuItem>
                        <MenuItem value="approved">Approved</MenuItem>
                        <MenuItem value="assigned">Assigned</MenuItem>
                        <MenuItem value="in_progress">In Progress</MenuItem>
                        <MenuItem value="on_hold">On Hold</MenuItem>
                        <MenuItem value="resolved">Resolved</MenuItem>
                        <MenuItem value="closed">Closed</MenuItem>
                        <MenuItem value="rejected">Rejected</MenuItem>
                        <MenuItem value="reopened">Reopened</MenuItem>
                      </Select>
                    </FormControl>
                  )}
                />
              </Box>

              <Box>
                <Typography variant="body2" sx={{ mb: 1, fontWeight: 600 }}>
                  Admin Notes
                </Typography>

                <Controller
                  name="adminNotes"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      size="small"
                      multiline
                      rows={3}
                      placeholder="Add internal notes about this case..."
                    />
                  )}
                />
              </Box>

              <Box>
                <Typography variant="body2" sx={{ mb: 1, fontWeight: 600 }}>
                  Resolution Notes
                </Typography>

                <Controller
                  name="resolutionNotes"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      size="small"
                      multiline
                      rows={3}
                      placeholder="Describe the assistance or outcome provided..."
                    />
                  )}
                />
              </Box>

              <Box>
                <Typography variant="body2" sx={{ mb: 1, fontWeight: 600 }}>
                  Public Update
                </Typography>

                <Controller
                  name="publicUpdate"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      size="small"
                      multiline
                      rows={3}
                      placeholder="Write an update visible to the user..."
                    />
                  )}
                />
              </Box>

            </Box>
          )}
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => dispatch(clearSelectedSupportRequest())}
            disabled={isLoading}
            sx={{ textTransform: "none" }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSubmit(handleUpdateCase)}
            disabled={isLoading || !selectedSupportRequest}
            sx={{ textTransform: "none" }}
          >
            {isLoading ? "Updating..." : "Update Case"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* DELETE CONFIRMATION DIALOG */}

      <Dialog
        open={deleteOpen}
        onClose={() => dispatch(clearSelectedSupportRequest())}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle sx={{ fontWeight: 700 }}>
          Delete Support Request?
        </DialogTitle>

        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Are you sure you want to delete the support request of{" "}
            <strong>
              {selectedSupportRequest?.beneficiaryName || "this beneficiary"}
            </strong>
            ? This action cannot be undone.
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => dispatch(clearSelectedSupportRequest())}
            disabled={isLoading}
            sx={{ textTransform: "none" }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            color="error"
            onClick={handleDelete}
            disabled={isLoading || !selectedSupportRequest}
            sx={{ textTransform: "none" }}
          >
            {isLoading ? "Deleting..." : "Delete"}
          </Button>
        </DialogActions>
      </Dialog>

    </Container>
  );
};

export default SupportRequestTable;
