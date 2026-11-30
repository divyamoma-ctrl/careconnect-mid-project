import {
  TableCell,
  TableRow,
  Chip,
  Switch,
  Select,
  MenuItem,
  IconButton,
  Tooltip,
} from "@mui/material";

import { Trash2 } from "lucide-react";
import type { AdminUser } from "../types/interface/userManagement.interface";
import {
  deleteUserThunk,
  updateUserRoleThunk,
  updateUserStatusThunk,
} from "../store/slice/userManangement.slice";
import { useAppDispatch } from "../hooks/useRedux";
import { toast } from "sonner";

interface UserCardProps {
  user: AdminUser;
}

const UserCard = ({ user }: UserCardProps) => {
  const dispatch = useAppDispatch();


  // Role Change 
  const handleRoleChange = async (newRole: string) => {
    try {
      const response = await dispatch(
        updateUserRoleThunk({
          userId: user.$id,
          role: newRole,
        }),
      ).unwrap();

      toast.success(response.message);
    } catch (error: any) {
      toast.error(typeof error === "string" ? error : "Failed to update role");
    }
  };

  // Status Change
  const handleStatusChange = async (newStatus: boolean) => {
    try {
      const response = await dispatch(
        updateUserStatusThunk({
          userId: user.$id,
          status: newStatus,
        }),
      ).unwrap();

      toast.success(response.message);
    } catch (error: any) {
      toast.error(
        typeof error === "string" ? error : "Failed to update status",
      );
    }
  };

  
  // Delete User
  const handleDelete = async () => {
    try {
      const response = await dispatch(deleteUserThunk(user.$id)).unwrap();
      console.log("Response from delete userthunk:", response);
      toast.success(response.message);
    } catch (error: any) {
      toast.error(error);
    }
  };



  return (
    <TableRow
      hover
      sx={{
        "&:last-child td, &:last-child th": {
          border: 0,
        },
      }}
    >
      {/* Name */}
      <TableCell sx={{ fontWeight: 600 }}>{user.name}</TableCell>

      {/* Email */}
      <TableCell>{user.email}</TableCell>

      {/* Phone */}
      <TableCell>{user.phone || "—"}</TableCell>

      {/* Role */}
      <TableCell>
        <Select
          size="small"
          value={user.role}
          onChange={(event) => handleRoleChange(event.target.value)}
          sx={{
            minWidth: 110,
            borderRadius: 2,
            fontSize: 14,
          }}
          renderValue={(value) => (
            <Chip
              label={value}
              size="small"
              variant="outlined"
              sx={{ textTransform: "capitalize" }}
            />
          )}
        >
          <MenuItem value="user">User</MenuItem>
          <MenuItem value="admin">Admin</MenuItem>
            <MenuItem value="program-coordinator">Program Coordinator</MenuItem>
        </Select>
      </TableCell>

      {/* Status */}
      <TableCell>
        <Tooltip title={user.status ? "Active" : "Inactive"}>
          <Switch
            checked={user.status}
            size="small"
            color="success"
            onChange={(event) => handleStatusChange(event.target.checked)}
          />
        </Tooltip>

        <Chip
          label={user.status ? "Active" : "Inactive"}
          size="small"
          color={user.status ? "success" : "default"}
          sx={{ ml: 1 }}
        />
      </TableCell>

      {/* Action */}
      <TableCell>
        <Tooltip title="Delete User">
          <IconButton size="small" color="error" onClick={handleDelete}>
            <Trash2 size={18} />
          </IconButton>
        </Tooltip>
      </TableCell>
    </TableRow>
  );
};

export default UserCard;
