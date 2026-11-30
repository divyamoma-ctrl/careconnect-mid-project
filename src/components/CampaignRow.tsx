import {
  TableCell,
  TableRow,
  Avatar,
  Chip,
  Switch,
  IconButton,
  Tooltip,
  Box,
  Typography,
} from "@mui/material";

import { Trash2 } from "lucide-react";

import type { Campaign } from "../types/interface/campaign.interface";

import {
  campaignStatusChangeThunk,
  deleteCampaignThunk,
} from "../store/slice/campaignCrud.slice";

import { useAppDispatch } from "../hooks/useRedux";
import { toast } from "sonner";

interface CampaignRowProps {
  campaign: Campaign;
}

const CampaignRow = ({ campaign }: CampaignRowProps) => {
  const dispatch = useAppDispatch();

  // Status Change
  const handleStatusChange = async (newStatus: string) => {
    try {
      const response = await dispatch(
        campaignStatusChangeThunk({
          id: campaign.$id,
          status: newStatus,
        }),
      ).unwrap();

      toast.success(response.message);
    } catch (error: any) {
      toast.error(
        typeof error === "string" ? error : "Failed to update campaign status",
      );
    }
  };

  // Delete Campaign
  const handleDelete = async () => {
    try {
      const response = await dispatch(
        deleteCampaignThunk(campaign.$id),
      ).unwrap();

      toast.success(response.message);
    } catch (error: any) {
      toast.error(
        typeof error === "string" ? error : "Failed to delete campaign",
      );
    }
  };

  return (
    <TableRow hover>
      {/* Campaign */}
      <TableCell>
        <Box sx={{display:"flex", alignItems:"center", gap:2}}>
          <Avatar
            src={campaign.imageurl}
            variant="rounded"
            sx={{ width: 48, height: 48 }}
          />

          <Typography sx={{fontWeight:600}}>
            {campaign.title}
          </Typography>
        </Box>
      </TableCell>

      {/* Category */}
      <TableCell>{campaign.category}</TableCell>

      {/* Target Amount */}
      <TableCell>
        ₹{campaign.targetAmount.toLocaleString("en-IN")}
      </TableCell>

      {/* Raised Amount */}
      <TableCell>
        ₹{campaign.raisedAmount.toLocaleString("en-IN")}
      </TableCell>

      {/* Status */}
      <TableCell>
        <Tooltip title={campaign.status}>
          <Switch
            checked={campaign.status === "active"}
            disabled={campaign.status === "completed"}
            size="small"
            color="success"
            onChange={(event) =>
              handleStatusChange(
                event.target.checked ? "active" : "inactive",
              )
            }
          />
        </Tooltip>

        <Chip
          label={campaign.status}
          size="small"
          color={
            campaign.status === "active"
              ? "success"
              : campaign.status === "completed"
                ? "default"
                : "warning"
          }
          sx={{ textTransform: "capitalize", ml: 1 }}
        />
      </TableCell>

      {/* Action */}
      <TableCell>
        <Tooltip title="Delete Campaign">
          <IconButton
            size="small"
            color="error"
            onClick={handleDelete}
          >
            <Trash2 size={18} />
          </IconButton>
        </Tooltip>
      </TableCell>
    </TableRow>
  );
};

export default CampaignRow;