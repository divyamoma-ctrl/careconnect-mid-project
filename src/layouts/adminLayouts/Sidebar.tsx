// import {
//   Drawer,
//   Box,
//   Typography,
//   List,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
// } from "@mui/material";

// import {
//   LayoutDashboard,
//   Users,
//   BriefcaseBusiness,
//   HandHeart,
//   Megaphone,
//   // Settings,
//   LogOut,
//   ClipboardList,
//   Globe,
//   LifeBuoy,
//   HandCoins,
// } from "lucide-react";

// import { NavLink } from "react-router-dom";
// import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
// import { logoutUserThunk } from "../../store/slice/auth.slice";
// import { toast } from "sonner";

// interface SideBarProps {
//   open: boolean;
//   onClose: () => void;
// }

// const SideBar = ({ open, onClose }: SideBarProps) => {
//   const dispatch = useAppDispatch();

//   const { role } = useAppSelector((state) => state.auth);

//   // Role-based menu items
//   const menuItems = {
//     // admin: [
//     //   {
//     //     title: "Dashboard",
//     //     path: "/admin/dashboard",
//     //     icon: LayoutDashboard,
//     //   },
//     //   {
//     //     title: "Users",
//     //     path: "/admin/users",
//     //     icon: Users,
//     //   },
//     //   {
//     //     title: "Volunteers",
//     //     path: "/admin/volunteers",
//     //     icon: HandHeart,
//     //   },
//     //   {
//     //     title: "Campaigns",
//     //     path: "/admin/campaigns",
//     //     icon: Megaphone,
//     //   },
//     // ],

//     admin: [
//       {
//         title: "Dashboard",
//         path: "/admin/dashboard",
//         icon: LayoutDashboard,
//       },
//       {
//         title: "Users",
//         path: "/admin/users",
//         icon: Users,
//       },
//       {
//         title: "Volunteers",
//         path: "/admin/volunteers",
//         icon: HandHeart,
//       },
//       {
//         title: "Manage Opportunities",
//         path: "/admin/opportunities",
//         icon: BriefcaseBusiness,
//       },
//       {
//         title: "Campaigns",
//         path: "/admin/campaigns",
//         icon: Megaphone,
//       },
//       {
//         title: "Campaign Support Record",
//         path: "/admin/campaign-support-record",
//         icon: ClipboardList,
//       },
//       {
//         title: "Donations",
//         path: "/admin/donations",
//         icon: HandCoins,
//       },
//       {
//         title: "Support Requests",
//         path: "/admin/support-requests",
//         icon: LifeBuoy,
//       },
//     ],

//     program_coordinator: [
//       {
//         title: "Dashboard",
//         path: "/admin/dashboard",
//         icon: LayoutDashboard,
//       },
//       {
//         title: "Volunteer Applications",
//         path: "/admin/volunteers",
//         icon: HandHeart,
//       },
//       {
//         title: "Manage Opportunities",
//         path: "/admin/opportunities",
//         icon: BriefcaseBusiness,
//       },
//       {
//         title: "Campaigns",
//         path: "/admin/campaigns",
//         icon: Megaphone,
//       },
//       {
//         title: "Campaign Support Record",
//         path: "/admin/campaign-support-record",
//         icon: ClipboardList,
//       },
//     ],

//     volunteer: [
//       {
//         title: "Dashboard",
//         path: "/admin/dashboard",
//         icon: LayoutDashboard,
//       },
//     ],

//     user: [
//       {
//         title: "Dashboard",
//         path: "/user-dashboard",
//         icon: LayoutDashboard,
//       },
//     ],
//   };

//   const currentMenu =
//     menuItems[role as keyof typeof menuItems] || menuItems.user;

//   const dashboardTitles = {
//     admin: "Admin Panel",
//     program_coordinator: "Program Coordinator",
//     volunteer: "Volunteer Panel",
//     user: "User Panel",
//   };

//   // Logout User
//   const logout = async () => {
//     try {
//       const response = await dispatch(logoutUserThunk()).unwrap();

//       if (response?.success) {
//         toast.success(response.message);
//         onClose();
//       } else {
//         toast.error(response?.message || "Logout Failed");
//       }
//     } catch (error: any) {
//       toast.error(
//         typeof error === "string" ? error : error?.message || "Logout Failed",
//       );
//     }
//   };

//   const drawerContent = (
//     <Box
//       sx={{
//         height: "100%",
//         display: "flex",
//         flexDirection: "column",
//         bgcolor: "primary.main",
//         color: "primary.contrastText",
//       }}
//     >
//       {/* Logo */}
//       <Box sx={{ p: 3 }}>
//         <Typography variant="h5">CareConnect</Typography>

//         <Typography variant="caption" sx={{ opacity: 0.7 }}>
//           {dashboardTitles[role as keyof typeof dashboardTitles] ||
//             "User Panel"}
//         </Typography>
//       </Box>

//       {/* Navigation Links */}
//       <List sx={{ px: 2 }}>
//         {currentMenu.map((item) => {
//           const Icon = item.icon;

//           return (
//             <ListItemButton
//               key={item.title}
//               component={NavLink}
//               to={item.path}
//               onClick={onClose}
//               end
//               sx={menuStyle}
//             >
//               <ListItemIcon sx={iconStyle}>
//                 <Icon size={20} />
//               </ListItemIcon>

//               <ListItemText
//                 primary={item.title}
//                 slotProps={{
//                   primary: {
//                     sx: { fontWeight: 500 },
//                   },
//                 }}
//               />
//             </ListItemButton>
//           );
//         })}
//       </List>

//       {/* Bottom Menu */}
//       <Box sx={{ mt: "auto", px: 1, pb: 1 }}>
//         {/* Back to Website */}
//         <ListItemButton
//           component={NavLink}
//           to="/"
//           onClick={onClose}
//           sx={menuStyle}
//         >
//           <ListItemIcon sx={iconStyle}>
//             <Globe size={20} />
//           </ListItemIcon>

//           <ListItemText primary="Back to Website" />
//         </ListItemButton>

//         {/* Settings */}
//         {/* <ListItemButton sx={menuStyle}>
//     <ListItemIcon sx={iconStyle}>
//       <Settings size={20} />
//     </ListItemIcon>
//     <ListItemText primary="Settings" />
//   </ListItemButton> */}

//         {/* Logout */}
//         <ListItemButton sx={menuStyle} onClick={logout}>
//           <ListItemIcon sx={iconStyle}>
//             <LogOut size={20} />
//           </ListItemIcon>
//           <ListItemText primary="Logout" />
//         </ListItemButton>
//       </Box>
//     </Box>
//   );

//   return (
//     <>
//       {/* Mobile Sidebar */}
//       <Drawer
//         variant="temporary"
//         open={open}
//         onClose={onClose}
//         ModalProps={{ keepMounted: true }}
//         sx={{
//           display: { xs: "block", md: "none" },
//           "& .MuiDrawer-paper": {
//             width: 260,
//             border: 0,
//           },
//         }}
//       >
//         {drawerContent}
//       </Drawer>

//       {/* Desktop Sidebar */}
//       <Drawer
//         variant="permanent"
//         sx={{
//           display: { xs: "none", md: "block" },
//           "& .MuiDrawer-paper": {
//             width: 260,
//             border: 0,
//           },
//         }}
//       >
//         {drawerContent}
//       </Drawer>
//     </>
//   );
// };

// // Common Styles
// const menuStyle = {
//   borderRadius: 2,
//   mb: 1,
//   color: "inherit",

//   "&.active": {
//     bgcolor: "secondary.main",
//     color: "secondary.contrastText",
//   },

//   "&:hover": {
//     bgcolor: "action.hover",
//   },
// };

// const iconStyle = {
//   color: "inherit",
//   minWidth: 40,
// };

// export default SideBar;



import {
  Drawer,
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Tooltip,
} from "@mui/material";
import { alpha } from "@mui/material/styles";

import {
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  HandHeart,
  Megaphone,
  LogOut,
  ClipboardList,
  Globe,
  LifeBuoy,
  HandCoins,
  HeartHandshake,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { logoutUserThunk } from "../../store/slice/auth.slice";
import { toast } from "sonner";

interface SideBarProps {
  open: boolean;
  onClose: () => void;
}

// Keep this in sync with AdminWrapper (260px)
const SIDEBAR_WIDTH = 260;

const SideBar = ({ open, onClose }: SideBarProps) => {
  const dispatch = useAppDispatch();
  const { role } = useAppSelector((state) => state.auth);

  // Role-based menu items
  const menuItems = {
    admin: [
      { title: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
      { title: "Users", path: "/admin/users", icon: Users },
      { title: "Volunteers", path: "/admin/volunteers", icon: HandHeart },
      {
        title: "Manage Opportunities",
        path: "/admin/opportunities",
        icon: BriefcaseBusiness,
      },
      { title: "Campaigns", path: "/admin/campaigns", icon: Megaphone },
      {
        title: "Campaign Support Record",
        path: "/admin/campaign-support-record",
        icon: ClipboardList,
      },
      { title: "Donations", path: "/admin/donations", icon: HandCoins },
      {
        title: "Support Requests",
        path: "/admin/support-requests",
        icon: LifeBuoy,
      },
    ],

    program_coordinator: [
      { title: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
      {
        title: "Volunteer Applications",
        path: "/admin/volunteers",
        icon: HandHeart,
      },
      {
        title: "Manage Opportunities",
        path: "/admin/opportunities",
        icon: BriefcaseBusiness,
      },
      { title: "Campaigns", path: "/admin/campaigns", icon: Megaphone },
      {
        title: "Campaign Support Record",
        path: "/admin/campaign-support-record",
        icon: ClipboardList,
      },
    ],

    volunteer: [
      { title: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    ],

    user: [
      { title: "Dashboard", path: "/user-dashboard", icon: LayoutDashboard },
    ],
  };

  const currentMenu =
    menuItems[role as keyof typeof menuItems] || menuItems.user;

  const dashboardTitles = {
    admin: "Admin Panel",
    program_coordinator: "Program Coordinator",
    volunteer: "Volunteer Panel",
    user: "User Panel",
  };

  // Logout User
  const logout = async () => {
    try {
      const response = await dispatch(logoutUserThunk()).unwrap();

      if (response?.success) {
        toast.success(response.message);
        onClose();
      } else {
        toast.error(response?.message || "Logout Failed");
      }
    } catch (error: any) {
      toast.error(
        typeof error === "string" ? error : error?.message || "Logout Failed",
      );
    }
  };

  const drawerContent = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        color: "primary.contrastText",
      }}
    >
      {/* Logo */}
      <Box
        sx={{ px: 2.5, py: 3, display: "flex", alignItems: "center", gap: 1.5 }}
      >
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: (theme) => alpha(theme.palette.common.white, 0.15),
            flexShrink: 0,
          }}
        >
          <HeartHandshake size={22} />
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="h6"
            noWrap
            sx={{ fontWeight: 700, lineHeight: 1.2 }}
          >
            CareConnect
          </Typography>

          <Typography
            variant="caption"
            noWrap
            sx={{ opacity: 0.7, display: "block" }}
          >
            {dashboardTitles[role as keyof typeof dashboardTitles] ||
              "User Panel"}
          </Typography>
        </Box>
      </Box>

      <Divider sx={dividerStyle} />

      {/* Navigation Links (scrollable) */}
      <List
        sx={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          overflowX: "hidden",
          px: 1.5,
          py: 2,
          "&::-webkit-scrollbar": { width: 4 },
          "&::-webkit-scrollbar-thumb": {
            bgcolor: (theme) => alpha(theme.palette.common.white, 0.25),
            borderRadius: 2,
          },
        }}
      >
        {currentMenu.map((item) => {
          const Icon = item.icon;

          return (
            <Tooltip
              key={item.title}
              title={item.title}
              placement="right"
              enterDelay={800}
            >
              <ListItemButton
                component={NavLink}
                to={item.path}
                onClick={onClose}
                end
                sx={menuStyle}
              >
                <ListItemIcon sx={iconStyle}>
                  <Icon size={19} />
                </ListItemIcon>

                <ListItemText
                  primary={item.title}
                  slotProps={{
                    primary: {
                      noWrap: true,
                      sx: { fontWeight: 500, fontSize: 14 },
                    },
                  }}
                  sx={{ m: 0, minWidth: 0 }}
                />
              </ListItemButton>
            </Tooltip>
          );
        })}
      </List>

      <Divider sx={dividerStyle} />

      {/* Bottom Menu */}
      <Box sx={{ px: 1.5, py: 1.5 }}>
        {/* Back to Website */}
        <ListItemButton
          component={NavLink}
          to="/"
          onClick={onClose}
          sx={{ ...menuStyle, "&.active": {} }}
        >
          <ListItemIcon sx={iconStyle}>
            <Globe size={19} />
          </ListItemIcon>

          <ListItemText
            primary="Back to Website"
            slotProps={{
              primary: { noWrap: true, sx: { fontWeight: 500, fontSize: 14 } },
            }}
            sx={{ m: 0 }}
          />
        </ListItemButton>

        {/* Logout */}
        <ListItemButton
          onClick={logout}
          sx={{
            ...menuStyle,
            mb: 0,
            "&:hover": {
              bgcolor: (theme) => alpha(theme.palette.error.main, 0.25),
            },
          }}
        >
          <ListItemIcon sx={iconStyle}>
            <LogOut size={19} />
          </ListItemIcon>

          <ListItemText
            primary="Logout"
            slotProps={{
              primary: { noWrap: true, sx: { fontWeight: 500, fontSize: 14 } },
            }}
            sx={{ m: 0 }}
          />
        </ListItemButton>
      </Box>
    </Box>
  );

  // Background lives on the paper so there is never any white gap
  const paperSx = {
    "& .MuiDrawer-paper": {
      width: SIDEBAR_WIDTH,
      border: 0,
      boxSizing: "border-box",
      height: "100%",
      bgcolor: "primary.main",
      backgroundImage: "none",
      overflow: "hidden",
    },
  };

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
          ...paperSx,
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop Sidebar
          No width / flexShrink on the root: AdminWrapper's <main> already
          adds ml: 260px, so adding it here would double the offset. */}
      <Drawer
        variant="permanent"
        open
        sx={{
          display: { xs: "none", md: "block" },
          ...paperSx,
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

// Common Styles
const menuStyle = {
  position: "relative",
  borderRadius: 2,
  mb: 0.5,
  px: 1.5,
  py: 1,
  color: "inherit",
  opacity: 0.85,
  transition: "all 0.2s ease",

  "&:hover": {
    opacity: 1,
    bgcolor: (theme: any) => alpha(theme.palette.common.white, 0.1),
  },

  "&.active": {
    opacity: 1,
    bgcolor: "secondary.main",
    color: "secondary.contrastText",
    boxShadow: "0 4px 12px rgba(0,0,0,0.18)",

    // left indicator bar
    "&::before": {
      content: '""',
      position: "absolute",
      left: -12,
      top: "20%",
      height: "60%",
      width: 4,
      borderRadius: "0 4px 4px 0",
      bgcolor: "secondary.main",
    },

    "&:hover": {
      bgcolor: "secondary.main",
    },
  },
};

const iconStyle = {
  color: "inherit",
  minWidth: 36,
};

const dividerStyle = {
  borderColor: (theme: any) => alpha(theme.palette.common.white, 0.12),
  mx: 2,
};

export default SideBar;