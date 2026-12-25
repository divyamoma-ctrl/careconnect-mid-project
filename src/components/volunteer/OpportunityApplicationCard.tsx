
import {
  TableCell,
  TableRow,
  Select,
  MenuItem,
  IconButton,
  Tooltip,
} from "@mui/material";

import { Eye, Trash2 } from "lucide-react";
import type { OpportunityApplication } from "../../types/interface/opportunityApplication.interface";



interface OpportunityApplicationCardProps {
  application: OpportunityApplication;

  onView: (application: OpportunityApplication) => void;

  onStatusChange: (
    rowId: string,
    status: "pending" | "reviewed" | "accepted" | "rejected"
  ) => void;

  onDelete: (rowId: string) => void;
}

const OpportunityApplicationCard = ({
  application,
  onView,
  onStatusChange,
  onDelete,
}: OpportunityApplicationCardProps) => {

  return (
    <TableRow hover>

      <TableCell sx={{ fontWeight: 600 }}>
        {application.name}
      </TableCell>

      <TableCell>{application.email}</TableCell>

      <TableCell>{application.phone}</TableCell>

      <TableCell>{application.availability}</TableCell>

      <TableCell sx={{ whiteSpace: "nowrap" }}>
        {new Date(application.$createdAt).toLocaleDateString()}
      </TableCell>

      {/* Status */}
      <TableCell>
        <Select
          size="small"
          value={application.status}
          onChange={(event) =>
            onStatusChange(
              application.$id,
              event.target.value as
                | "pending"
                | "reviewed"
                | "accepted"
                | "rejected"
            )
          }
          sx={{
            minWidth: 125,
            textTransform: "capitalize",
          }}
        >
          <MenuItem value="pending">Pending</MenuItem>
          <MenuItem value="reviewed">Reviewed</MenuItem>
          <MenuItem value="accepted">Accepted</MenuItem>
          <MenuItem value="rejected">Rejected</MenuItem>
        </Select>
      </TableCell>

      {/* Actions */}
      <TableCell>
        <Tooltip title="View Application">
          <IconButton
            size="small"
            color="primary"
            onClick={() => onView(application)}
          >
            <Eye size={18} />
          </IconButton>
        </Tooltip>

        <Tooltip title="Delete Application">
          <IconButton
            size="small"
            color="error"
            onClick={() => onDelete(application.$id)}
          >
            <Trash2 size={18} />
          </IconButton>
        </Tooltip>
      </TableCell>

    </TableRow>
  );
};

export default OpportunityApplicationCard;
