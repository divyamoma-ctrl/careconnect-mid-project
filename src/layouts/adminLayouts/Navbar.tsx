// import {
//   AppBar,
//   Toolbar,
//   Typography,
//   IconButton,
//   Avatar,
//   Box,
//   Badge,
// } from "@mui/material";

// import {
//   BellRing,
//   Menu,
//   // Notifications,
// } from "lucide-react";
// import { useAppSelector } from "../../hooks/useRedux";

// interface NavbarProps {
//   onMenuClick: () => void;
// }

// const Navbar = ({ onMenuClick }: NavbarProps) => {

//   const { role } = useAppSelector((state) => state.auth);

// const dashboardTitle =
//   role === "admin"
//     ? "Admin Dashboard"
//     : role === "program_coordinator"
//       ? "Program Coordinator"
//       : role === "volunteer"
//         ? "Volunteer Dashboard"
//         : "User Dashboard";

  
//   return (
//     <AppBar
//       position="fixed"
//       elevation={0}
//       color="inherit"
//       sx={{
//         width: { md: `calc(100% - 260px)` },
//         ml: { md: "260px" },
//         borderBottom: 1,
//         borderColor: "divider",
//         bgcolor: "background.paper",
//       }}
//     >
//       <Toolbar sx={{ justifyContent: "space-between" }}>
//         <Box sx={{display:"flex", alignItems:"center", gap:2}}>
//           <IconButton
//             onClick={onMenuClick}
//             sx={{ display: { md: "none" } }}
//           >
//             <Menu size={22} />
//           </IconButton>

//           <Typography
//             variant="h6"
    
//             color="text.primary"
//           >
//         {dashboardTitle}
//           </Typography>
//         </Box>

//         <Box sx={{display:"flex", alignItems:"center", gap:2}}>
//           <IconButton color="inherit">
//             <Badge color="secondary" variant="dot">
//               {/* <Notifications size={21} /> */}
//               <BellRing strokeWidth={1.25} size={21} />
//             </Badge>
//           </IconButton>

//           <Box sx={{display:"flex", alignItems:"center", gap:1}}>
//             <Avatar
//               sx={{
//                 bgcolor: "primary.main",
//                 color: "primary.contrastText",
//                 width: 36,
//                 height: 36,
//               }}
//             >
//               A
//             </Avatar>

//             <Box sx={{ display: { xs: "none", sm: "block" } }}>
//               <Typography variant="body2" >
//                 Admin
//               </Typography>

//               <Typography variant="caption" color="text.secondary">
//                 Super Admin
//               </Typography>
//             </Box>
//           </Box>
//         </Box>
//       </Toolbar>
//     </AppBar>
//   );
// };

// export default Navbar;






import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Box,
  Badge,
} from "@mui/material";

import {
  BellRing,
  Menu,
} from "lucide-react";

import { useAppSelector } from "../../hooks/useRedux";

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
          <IconButton color="inherit">
            <Badge color="secondary" variant="dot">
              <BellRing strokeWidth={1.25} size={21} />
            </Badge>
          </IconButton>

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
