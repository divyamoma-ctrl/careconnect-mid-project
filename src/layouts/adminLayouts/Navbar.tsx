
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Box,

} from "@mui/material";

import {

  Menu,
} from "lucide-react";

import { useAppSelector } from "../../hooks/useRedux";
import NotificationBell from "../../components/common/NotificationBell";

interface NavbarProps {
  onMenuClick: () => void;
}

const Navbar = ({ onMenuClick }: NavbarProps) => {
  const { role } = useAppSelector((state) => state.auth);


 
  const roleDetails = {
    admin: {
      title: "Admin Dashboard",
      name: "Admin",
      designation: "Super Admin",
      initial: "A",
    },
    program_coordinator: {
      title: "Program Coordinator Dashboard",
      name: "Coordinator",
      designation: "Program Coordinator",
      initial: "P",
    },
    volunteer: {
      title: "Volunteer Dashboard",
      name: "Volunteer",
      designation: "Volunteer Member",
      initial: "V",
    },
    user: {
      title: "User Dashboard",
      name: "User",
      designation: "Member",
      initial: "U",
    },
  };

  const currentRole =
    roleDetails[role as keyof typeof roleDetails] ||
    roleDetails.user;

  return (
    <AppBar
      position="fixed"
      elevation={0}
      color="inherit"
      sx={{
        width: { md: "calc(100% - 260px)" },
        ml: { md: "260px" },
        borderBottom: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>

        {/* Left Side */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <IconButton
            onClick={onMenuClick}
            sx={{ display: { md: "none" } }}
          >
            <Menu size={22} />
          </IconButton>

          <Typography variant="h6" color="text.primary">
            {currentRole.title}
          </Typography>
        </Box>

        {/* Right Side */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
         <NotificationBell />

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Avatar
              sx={{
                bgcolor: "primary.main",
                color: "primary.contrastText",
                width: 36,
                height: 36,
              }}
            >
              {currentRole.initial}
            </Avatar>

            <Box sx={{ display: { xs: "none", sm: "block" } }}>
              <Typography variant="body2">
                {currentRole.name}
              </Typography>

              <Typography variant="caption" color="text.secondary">
                {currentRole.designation}
              </Typography>
            </Box>
          </Box>
        </Box>

      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
