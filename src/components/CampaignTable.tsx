import { useEffect, useState } from "react";

import {
  Box,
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
  Button,
} from "@mui/material";

import { Search } from "lucide-react";

import CampaignRow from "./CampaignRow";

import { useAppDispatch, useAppSelector } from "../hooks/useRedux";

import {
  getCampaignsThunk,
  setFirstPage,
  setLimit,
  setNext,
  setPrev,
} from "../store/slice/campaignCrud.slice";
import type { Campaign } from "../types/interface/campaign.interface";

const CampaignTable = () => {
  const dispatch = useAppDispatch();

  const [search, setSearch] = useState("");

  const { isLoading, isError, campaigns, pagination } = useAppSelector(
    (state) => state.campaignCrud,
  );

  // Fetch Campaigns
  useEffect(() => {
    dispatch(
      getCampaignsThunk({
        page: pagination.page,
        limit: pagination.limit,
        search: search,
      }),
    );
  }, [dispatch, pagination.page, pagination.limit, search]);

  return (
    <Container maxWidth="xl">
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
          <Typography variant="h5">Campaign Management</Typography>

          <Typography variant="body2" color="text.secondary">
            View and manage all campaigns.
          </Typography>
        </Box>
      </Box>

      {/* Search */}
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
          placeholder="Search campaigns..."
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

      {/* Table */}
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
        <Table sx={{ minWidth: 900 }}>
          <TableHead>
            <TableRow sx={{ bgcolor: "action.hover" }}>
              {[
                "Campaign",
                "Category",
                "Target Amount",
                "Raised Amount",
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
                <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                  <CircularProgress size={28} />
                </TableCell>
              </TableRow>
            ) : isError ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                  <Typography color="error">{isError}</Typography>
                </TableCell>
              </TableRow>
            ) : campaigns.length > 0 ? (
              campaigns.map((campaign:  Campaign) => (
                <CampaignRow key={campaign.$id} campaign={campaign} />
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                  <Typography color="text.secondary">
                    No campaigns found.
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
          value={pagination.limit}
          onChange={(event) => dispatch(setLimit(Number(event.target.value)))}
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
    </Container>
  );
};

export default CampaignTable;