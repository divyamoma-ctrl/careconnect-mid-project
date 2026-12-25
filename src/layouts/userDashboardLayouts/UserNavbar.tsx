
// import {
//   AppBar,
//   Toolbar,
//   Typography,
//   IconButton,
//   Avatar,
//   Box,
//   Badge,
// } from "@mui/material";

// import { BellRing, Menu } from "lucide-react";
// import { useAppSelector } from "../../hooks/useRedux";

// interface UserNavbarProps {
//   onMenuClick: () => void;
// }

// const UserNavbar = ({ onMenuClick }: UserNavbarProps) => {
//   const { user } = useAppSelector((state) => state.auth);

//   const userName = user?.name || "User";
//   const userInitial = userName.charAt(0).toUpperCase();

//   return (
//     <AppBar
//       position="fixed"
//       elevation={0}
//       color="inherit"
//       sx={{
//         width: { md: "calc(100% - 260px)" },
//         ml: { md: "260px" },
//         borderBottom: 1,
//         borderColor: "divider",
//         bgcolor: "background.paper",
//       }}
//     >
//       <Toolbar sx={{ justifyContent: "space-between" }}>

//         {/* Left Side */}
//         <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//           <IconButton
//             onClick={onMenuClick}
//             sx={{ display: { md: "none" } }}
//           >
//             <Menu size={22} />
//           </IconButton>

//           <Typography variant="h6" color="text.primary">
//             My Account
//           </Typography>
//         </Box>

//         {/* Right Side */}
//         <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//           <IconButton color="inherit">
//             <Badge color="secondary" variant="dot">
//               <BellRing size={21} strokeWidth={1.25} />
//             </Badge>
//           </IconButton>

//           <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//             <Avatar
//               sx={{
//                 bgcolor: "primary.main",
//                 color: "primary.contrastText",
//                 width: 36,
//                 height: 36,
//               }}
//             >
//               {userInitial}
//             </Avatar>

//             <Box sx={{ display: { xs: "none", sm: "block" } }}>
//               <Typography variant="body2" fontWeight={600}>
//                 {userName}
//               </Typography>

//               <Typography variant="caption" color="text.secondary">
//                 Member
//               </Typography>
//             </Box>
//           </Box>
//         </Box>

//       </Toolbar>
//     </AppBar>
//   );
// };

// export default UserNavbar;




import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Box,
 
} from "@mui/material";

import { Menu } from "lucide-react";
import { useAppSelector } from "../../hooks/useRedux";
import NotificationBell from "../../components/common/NotificationBell";

interface UserNavbarProps {
  onMenuClick: () => void;
}

const UserNavbar = ({ onMenuClick }: UserNavbarProps) => {
  const { user } = useAppSelector((state) => state.auth);

  const userName = user?.name || "User";
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <AppBar
      position="fixed"
      elevation={0}
      color="inherit"
      sx={{
        width: { xs: "100%", md: "calc(100% - 260px)" },
        ml: { xs: 0, md: "260px" },
        borderBottom: "1px solid #F1EEDC",
        bgcolor: "#FFFFFF",
        color: "#252525",
      }}
    >
      <Toolbar
        sx={{
          minHeight: "68px !important",
          px: { xs: 2, md: 3 },
          justifyContent: "space-between",
        }}
      >
        {/* Left Side */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <IconButton
            onClick={onMenuClick}
            sx={{
              display: { md: "none" },
              color: "#333333",
            }}
          >
            <Menu size={21} />
          </IconButton>

          <Box>
            <Typography
              sx={{
                fontSize: "17px",
                fontWeight: 700,
                color: "#222222",
              }}
            >
              My Account
            </Typography>

            <Typography
              sx={{
                fontSize: "11px",
                color: "#888888",
              }}
            >
              Welcome to your CareConnect space
            </Typography>
          </Box>
        </Box>

        {/* Right Side */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {/* <IconButton
            sx={{
              color: "#333333",
              bgcolor: "#FFF8DE",
              width: 37,
              height: 37,
              "&:hover": {
                bgcolor: "#FACC15",
              },
            }}
          >
            <Badge color="warning" variant="dot">
              <Bell size={19} strokeWidth={1.8} />
            </Badge>
          </IconButton> */}

          <NotificationBell/>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              pl: 1.5,
              borderLeft: "1px solid #EEEEEE",
            }}
          >
            <Avatar
              sx={{
                bgcolor: "#FACC15",
                color: "#222222",
                width: 37,
                height: 37,
                fontSize: "14px",
                fontWeight: 700,
              }}
            >
              {userInitial}
            </Avatar>

            <Box sx={{ display: { xs: "none", sm: "block" } }}>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#292929",
                }}
              >
                {userName}
              </Typography>

              <Typography
                sx={{
                  fontSize: "10px",
                  color: "#888888",
                }}
              >
                CareConnect Member
              </Typography>
            </Box>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default UserNavbar;
