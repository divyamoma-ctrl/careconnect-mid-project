



import {
  Drawer,
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import {

  UserRound,
  HandHeart,
  // Heart,
  ClipboardList,
  LogOut,
  IndianRupee,
  LifeBuoy,
  House,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../hooks/useRedux";
import { logoutUserThunk } from "../../store/slice/auth.slice";
import { toast } from "sonner";

interface UserSidebarProps {
  open: boolean;
  onClose: () => void;
}

const UserSidebar = ({ open, onClose }: UserSidebarProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const menuItems = [
 
    {
      title: "My Profile",
      path: "/user-dashboard",
      icon: UserRound,
      end: true
    },
    {
      title: "My Donations",
      path: "/user-dashboard/donations",
     icon: IndianRupee,
    },
    {
      title: "My Campaign Support",
      path: "/user-dashboard/campaign-support",
      icon: HandHeart,
    },
    // {
    //   title: "My Campaign Wishlist",
    //   path: "/user-dashboard/wishlist",
    //   icon: Heart,
    // },
    {
      title: "My Volunteer Applications",
      path: "/user-dashboard/applications",
      icon: ClipboardList,
    },
    {
  title: "My Support Requests",
  path: "/user-dashboard/support-requests",
  icon: LifeBuoy,
},
  ];

 const logout = async () => {
  try {
    const response = await dispatch(logoutUserThunk()).unwrap();

    if (response?.success) {
      toast.success(response.message || "Logged out successfully");

      onClose();

      navigate("/", { replace: true });
    } else {
      toast.error(response?.message || "Logout Failed");
    }
  } catch (error: unknown) {
    const message =
      typeof error === "string"
        ? error
        : error &&
            typeof error === "object" &&
            "message" in error
          ? String(error.message)
          : "Logout Failed";

    toast.error(message);
  }
};
  const drawerContent = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "#FFFFFF",
        color: "#252525",
      }}
    >
      {/* Logo */}
      <Box
        sx={{
          px: 3,
          py: 3,
          borderBottom: "1px solid #F1EEDC",
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontWeight: 800,
            color: "#171717",
            letterSpacing: "-0.7px",
          }}
        >
          Care<span style={{ color: "#FACC15" }}>Connect.</span>
        </Typography>

        <Typography
          sx={{
            fontSize: "11px",
            color: "#858585",
            mt: 0.5,
          }}
        >
          Your personal account
        </Typography>

        <Box
          sx={{
            width: 38,
            height: 3,
            bgcolor: "#FACC15",
            borderRadius: 5,
            mt: 1.5,
          }}
        />
      </Box>

      {/* Menu Heading */}
      <Box sx={{ px: 3, pt: 3, pb: 1 }}>
        <Typography
          sx={{
            fontSize: "10px",
            fontWeight: 700,
            color: "#999999",
            letterSpacing: "1px",
            textTransform: "uppercase",
          }}
        >
          My Account
        </Typography>
      </Box>

      {/* Navigation */}
      <List sx={{ px: 2, py: 0 }}>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <ListItemButton
              key={item.title}
              component={NavLink}
              to={item.path}
              end={item.end}
              onClick={onClose}
              sx={menuStyle}
            >
              <ListItemIcon sx={iconStyle}>
                <Icon size={18} strokeWidth={1.8} />
              </ListItemIcon>

              <ListItemText
                primary={item.title}
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: "12.5px",
                      fontWeight: 500,
                    },
                  },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

      {/* Bottom Menu */}
      <Box
        sx={{
          mt: "auto",
          px: 2,
          pb: 2,
          pt: 2,
          borderTop: "1px solid #F1EEDC",
        }}
      >
        <ListItemButton
          component={NavLink}
          to="/"
          onClick={onClose}
          sx={bottomMenuStyle}
        >
          <ListItemIcon sx={iconStyle}>
            {/* <Globe size={18} /> */}
            <House size={18} />
          </ListItemIcon>

          <ListItemText
            primary="Back to Home"
            slotProps={{
              primary: {
                sx: { fontSize: "12.5px", fontWeight: 500 },
              },
            }}
          />
        </ListItemButton>

        <ListItemButton
          onClick={logout}
          sx={bottomMenuStyle}
        >
          <ListItemIcon sx={iconStyle}>
            <LogOut size={18} />
          </ListItemIcon>

          <ListItemText
            primary="Logout"
            slotProps={{
              primary: {
                sx: { fontSize: "12.5px", fontWeight: 500 },
              },
            }}
          />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <>
      {/* Mobile Sidebar */}
      <Drawer
        variant="temporary"
        open={open}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: 260,
            border: 0,
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            width: 260,
            border: 0,
            borderRight: "1px solid #F1EEDC",
            boxSizing: "border-box",
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

// Sidebar Menu Styles
const menuStyle = {
  borderRadius: "9px",
  mb: 0.7,
  minHeight: 42,
  px: 1.5,
  color: "#555555",
  transition: "all 0.2s ease",

  "&.active": {
    bgcolor: "#FACC15",
    color: "#222222",

    "& .MuiListItemIcon-root": {
      color: "#222222",
    },

    "&:hover": {
      bgcolor: "#F5C400",
    },
  },

  "&:hover": {
    bgcolor: "#FFF8DE",
  },
};

const bottomMenuStyle = {
  ...menuStyle,
  mb: 0.5,
};

const iconStyle = {
  color: "#777777",
  minWidth: 35,
};

export default UserSidebar;







