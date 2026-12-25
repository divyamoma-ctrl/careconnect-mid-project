
import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Card,
  CircularProgress,
  Container,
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
  Typography,
  Chip,
  DialogActions,
  IconButton,
  DialogContent,
  DialogTitle,
  Dialog,
} from "@mui/material";

import { Search, Users, X } from "lucide-react";
import { toast } from "sonner";



import { deleteOpportunityApplicationThunk, getOpportunityApplicationsThunk, setLimit, setNext, setPrev, updateOpportunityApplicationStatusThunk } from "../../store/slice/opportunityApplicationCrud.slice";
import type { OpportunityApplication } from "../../types/interface/opportunityApplication.interface";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import OpportunityApplicationCard from "./OpportunityApplicationCard";

const OpportunityApplicationTable = () => {
  const dispatch = useAppDispatch();

  const [search, setSearch] = useState("");

  const [selectedApplication, setSelectedApplication] =
    useState<OpportunityApplication | null>(null);

  const {
    applications,
    isLoading,
    isError,
    error,
    page,
    limit,
    total,
  } = useAppSelector((state) => state.opportunityApplicationCrud);

  useEffect(() => {
    dispatch(
      getOpportunityApplicationsThunk({
        page,
        limit,
      }),
    );
  }, [dispatch, page, limit]);

  // Search applications
  const filteredApplications = applications.filter((application) => {
    return (
      application.name.toLowerCase().includes(search.toLowerCase()) ||
      application.email.toLowerCase().includes(search.toLowerCase()) ||
      application.phone.includes(search) ||
      application.skills.toLowerCase().includes(search.toLowerCase())
    );
  });

  // Change status
  const handleStatusChange = async (
    rowId: string,
    status: "pending" | "reviewed" | "accepted" | "rejected",
  ) => {
    try {
      await dispatch(
        updateOpportunityApplicationStatusThunk({
          rowId,
          status,
        }),
      ).unwrap();

      toast.success("Application status updated successfully");
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Failed to update application status",
      );
    }
  };

  // Delete application
  const handleDelete = async (rowId: string) => {
    try {
      await dispatch(
        deleteOpportunityApplicationThunk(rowId),
      ).unwrap();

      toast.success("Application deleted successfully");

      setSelectedApplication(null);
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Failed to delete application",
      );
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>

      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Volunteer Applications
          </Typography>

          <Typography variant="body2" color="text.secondary">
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

      {/* Search */}
      <Card
        elevation={0}
        sx={{
          p: 2,
          mb: 3,
          border: "1px solid #E7E5E4",
          borderRadius: 2,
        }}
      >
        <TextField
          fullWidth
          size="small"
          placeholder="Search applications..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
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

      {/* Table */}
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
                "Availability",
                "Applied On",
                "Status",
                "Action",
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
                <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                  <CircularProgress size={28} />
                </TableCell>
              </TableRow>
            ) : isError ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                  <Typography color="error">
                    {error || "Something went wrong"}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : filteredApplications.length > 0 ? (
              filteredApplications.map((application) => (
                <OpportunityApplicationCard
                  key={application.$id}
                  application={application}
                  onView={setSelectedApplication}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDelete}
                />
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                  <Typography color="text.secondary">
                    No applications found.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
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
            dispatch(setLimit(Number(event.target.value)))
          }
        >
          <MenuItem value={5}>5</MenuItem>
          <MenuItem value={10}>10</MenuItem>
          <MenuItem value={15}>15</MenuItem>
          <MenuItem value={20}>20</MenuItem>
        </Select>

        <Typography variant="body2" color="text.secondary">
          Page {page} | Result: {total}
        </Typography>

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            variant="outlined"
            disabled={page <= 1 || isLoading}
            onClick={() => dispatch(setPrev())}
            sx={{ textTransform: "none" }}
          >
            Prev
          </Button>

          <Button
            variant="outlined"
            disabled={page * limit >= total || isLoading}
            onClick={() => dispatch(setNext())}
            sx={{ textTransform: "none" }}
          >
            Next
          </Button>
        </Box>
      </Box>

      {/* Details Dialog */}
      <Dialog
        open={selectedApplication !== null}
        onClose={() => setSelectedApplication(null)}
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

          <IconButton onClick={() => setSelectedApplication(null)}>
            <X size={20} />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          {selectedApplication && (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {[
                ["Applicant Name", selectedApplication.name],
                ["Email Address", selectedApplication.email],
                ["Phone Number", selectedApplication.phone],
                ["Skills", selectedApplication.skills],
                ["Availability", selectedApplication.availability],
                ["Message", selectedApplication.message],
              ].map(([label, value]) => (
                <Box key={label}>
                  <Typography variant="caption" color="text.secondary">
                    {label}
                  </Typography>
                  <Typography sx={{ fontWeight: 500 }}>
                    {value || "Not provided"}
                  </Typography>
                </Box>
              ))}

              <Box>
                <Typography variant="caption" color="text.secondary">
                  Status
                </Typography>
                <Typography sx={{ textTransform: "capitalize" }}>
                  {selectedApplication.status}
                </Typography>
              </Box>
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={() => setSelectedApplication(null)}
            variant="contained"
            sx={{
              bgcolor: "#D97706",
              textTransform: "none",
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

    </Container>
  );
};

export default OpportunityApplicationTable;
