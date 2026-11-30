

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
//   HeartHandshake,
//   HandHeart,
//   Megaphone,
//   Settings,
//   LogOut,
//   IndianRupee,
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


//     const dispatch = useAppDispatch();
  
//     const { isAuthenticate, role } = useAppSelector((state) => state.auth);


  
//     console.log("Isauth", role, isAuthenticate);

//     // Logout User
//   const logout = async () => {
//     try {
//       const response = await dispatch(logoutUserThunk()).unwrap();

//       console.log("logout response", response);

//       if (response?.success) {
//         toast.success(response?.message);

      
//       } else {
//         toast.error(response?.message);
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
//           Admin Panel
//         </Typography>
//       </Box>

//       {/* Navigation Links */}
//       <List sx={{ px: 2 }}>
//         <ListItemButton
//           component={NavLink}
//           to="/admin/dashboard"
//           onClick={onClose}
//           sx={menuStyle}
//         >
//           <ListItemIcon sx={iconStyle}>
//             <LayoutDashboard size={20} />
//           </ListItemIcon>
//           <ListItemText
//             primary="Dashboard"
//             slotProps={{ primary: { sx: { fontWeight: 500 } } }}
//           />
//         </ListItemButton>

//         <ListItemButton
//           component={NavLink}
//           to="/admin/users"
//           onClick={onClose}
//           sx={menuStyle}
//         >
//           <ListItemIcon sx={iconStyle}>
//             <Users size={20} />
//           </ListItemIcon>
//           <ListItemText
//             primary="Users"
//             slotProps={{ primary: { sx: { fontWeight: 500 } } }}
//           />
//         </ListItemButton>

//         <ListItemButton
//           component={NavLink}
//           to="/admin/volunteers"
//           onClick={onClose}
//           sx={menuStyle}
//         >
//           <ListItemIcon sx={iconStyle}>
//             <HandHeart size={20} />
//           </ListItemIcon>
//           <ListItemText
//             primary="Volunteers"
//             slotProps={{ primary: { sx: { fontWeight: 500 } } }}
//           />
//         </ListItemButton>

//         <ListItemButton
//           component={NavLink}
//           to="/admin/campaigns"
//           onClick={onClose}
//           sx={menuStyle}
//         >
//           <ListItemIcon sx={iconStyle}>
//             <Megaphone size={20} />
//           </ListItemIcon>
//           <ListItemText
//             primary="Campaigns"
//             slotProps={{ primary: { sx: { fontWeight: 500 } } }}
//           />
//         </ListItemButton>

//         <ListItemButton
//           component={NavLink}
//           to="/admin/donations"
//           onClick={onClose}
//           sx={menuStyle}
//         >
//           <ListItemIcon sx={iconStyle}>
//             <IndianRupee size={20} />
//           </ListItemIcon>
//           <ListItemText
//             primary="Donations"
//             slotProps={{
//               primary: { sx: { fontWeight: 500 } },
//             }}
//           />
//         </ListItemButton>

//         <ListItemButton
//           component={NavLink}
//           to="/admin/contacts"
//           onClick={onClose}
//           sx={menuStyle}
//         >
//           <ListItemIcon sx={iconStyle}>
//             <HeartHandshake size={20} />
//           </ListItemIcon>
//           <ListItemText
//             primary="Contacts"
//             slotProps={{ primary: { sx: { fontWeight: 500 } } }}
//           />
//         </ListItemButton>
//       </List>

//       {/* Bottom Menu */}
//       <Box sx={{ mt: "auto", px: 2, pb: 2 }}>
//         <ListItemButton sx={menuStyle}>
//           <ListItemIcon sx={iconStyle}>
//             <Settings size={20} />
//           </ListItemIcon>
//           <ListItemText primary="Settings" />
//         </ListItemButton>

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

// // Common styles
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
} from "@mui/material";

import {
  LayoutDashboard,
  Users,

  HandHeart,
  Megaphone,
  Settings,
  LogOut,
ClipboardList,
  Globe,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { logoutUserThunk } from "../../store/slice/auth.slice";
import { toast } from "sonner";

interface SideBarProps {
  open: boolean;
  onClose: () => void;
}

const SideBar = ({ open, onClose }: SideBarProps) => {
  const dispatch = useAppDispatch();

  const { role } = useAppSelector((state) => state.auth);

  // Role-based menu items
 const menuItems = {
  admin: [
    {
      title: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Users",
      path: "/admin/users",
      icon: Users,
    },
    {
      title: "Volunteers",
      path: "/admin/volunteers",
      icon: HandHeart,
    },
    {
      title: "Campaigns",
      path: "/admin/campaigns",
      icon: Megaphone,
    },
  ],

  program_coordinator: [
    {
      title: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Volunteers",
      path: "/admin/volunteers",
      icon: HandHeart,
    },
    {
      title: "Campaigns",
      path: "/admin/campaigns",
      icon: Megaphone,
    },
     {
      title: "Campaign Support Record",
      path: "/admin/campaign-support-record",
      icon:  ClipboardList,
    },
  ],

  volunteer: [
    {
      title: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
  ],

  user: [
    {
      title: "Dashboard",
      path: "/user-dashboard",
      icon: LayoutDashboard,
    },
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
        typeof error === "string"
          ? error
          : error?.message || "Logout Failed"
      );
    }
  };

  const drawerContent = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "primary.main",
        color: "primary.contrastText",
      }}
    >
      {/* Logo */}
      <Box sx={{ p: 3 }}>
        <Typography variant="h5">
          CareConnect
        </Typography>

        <Typography variant="caption" sx={{ opacity: 0.7 }}>
          {dashboardTitles[role as keyof typeof dashboardTitles] || "User Panel"}
        </Typography>
      </Box>

      {/* Navigation Links */}
      <List sx={{ px: 2 }}>
        {currentMenu.map((item) => {
          const Icon = item.icon;

          return (
            <ListItemButton
              key={item.title}
              component={NavLink}
              to={item.path}
              onClick={onClose}
              end
              sx={menuStyle}
            >
              <ListItemIcon sx={iconStyle}>
                <Icon size={20} />
              </ListItemIcon>

              <ListItemText
                primary={item.title}
                slotProps={{
                  primary: {
                    sx: { fontWeight: 500 },
                  },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

   {/* Bottom Menu */}
<Box sx={{ mt: "auto", px: 2, pb: 2 }}>

  {/* Back to Website */}
  <ListItemButton
    component={NavLink}
    to="/"
    onClick={onClose}
    sx={menuStyle}
  >
    <ListItemIcon sx={iconStyle}>
      <Globe size={20} />
    </ListItemIcon>

    <ListItemText primary="Back to Website" />
  </ListItemButton>

  {/* Settings */}
  <ListItemButton sx={menuStyle}>
    <ListItemIcon sx={iconStyle}>
      <Settings size={20} />
    </ListItemIcon>
    <ListItemText primary="Settings" />
  </ListItemButton>

  {/* Logout */}
  <ListItemButton sx={menuStyle} onClick={logout}>
    <ListItemIcon sx={iconStyle}>
      <LogOut size={20} />
    </ListItemIcon>
    <ListItemText primary="Logout" />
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
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

// Common Styles
const menuStyle = {
  borderRadius: 2,
  mb: 1,
  color: "inherit",

  "&.active": {
    bgcolor: "secondary.main",
    color: "secondary.contrastText",
  },

  "&:hover": {
    bgcolor: "action.hover",
  },
};

const iconStyle = {
  color: "inherit",
  minWidth: 40,
};

export default SideBar;
