
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Divider,
  Grid,
  Typography,
  useTheme,
} from "@mui/material";

import {
  UserRound,
  Mail,
  Phone,
  HeartHandshake,
  ClipboardList,
  Heart,
  ArrowUpRight,
  IndianRupee,
  LifeBuoy,
} from "lucide-react";

import { useAppSelector } from "../../hooks/useRedux";
import { useNavigate } from "react-router-dom";

const MyProfile = () => {
  const navigate = useNavigate();
  const theme = useTheme();

  const { user } = useAppSelector((state) => state.auth);

  const accountCards = [
    {
      title: "My Donations",
      description: "View your donation history and payment details.",
      icon: IndianRupee,
      path: "user-dashboard/donations",
    },
    {
      title: "My Campaign Support",
      description: "View your campaign contributions and support history.",
      icon: HeartHandshake,
      path: "/user-dashboard/campaign-support",
    },
    {
      title: "My Volunteer Applications",
      description: "Track your volunteer applications and their status.",
      icon: ClipboardList,
      path: "/user-dashboard/applications",
    },
    {
      title: "My Emergency Requests",
      description: "Check your emergency requests and assistance updates.",
      icon: LifeBuoy,
      path: "/user-dashboard/emergency-requests",
    },
    {
      title: "My Wishlist",
      description: "View the campaigns you have saved.",
      icon: Heart,
      path: "/user-dashboard/wishlist",
    },
  ];

  const labelSx = {
    color: theme.palette.text.secondary,
    mb: 0.75,
    fontSize: 13,
  };

  // Reusable row: icon + text side by side
  const rowSx = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 1,
  };

  return (
    <Box sx={{ maxWidth: 1200, mx: "auto", pb: 4 }}>
      {/* PAGE HEADING */}
      <Box sx={{ mb: 4 }}>
        <Typography
          sx={{
            color: theme.palette.primary.dark,
            fontWeight: 700,
            fontSize: 12,
            letterSpacing: 1.8,
            mb: 1,
          }}
        >
          MY ACCOUNT
        </Typography>

        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: theme.palette.secondary.main,
            mb: 1,
            fontSize: { xs: 26, md: 32 },
          }}
        >
          My Profile
        </Typography>

        <Typography
          sx={{
            color: theme.palette.text.secondary,
            fontSize: 14,
          }}
        >
          Manage your personal information and account activities.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* PERSONAL INFORMATION */}
        <Grid size={{ xs: 12 }}>
          <Card
            elevation={0}
            sx={{
              border: 1,
              borderColor: theme.palette.divider,
              borderRadius: 3,
              bgcolor: theme.palette.background.paper,
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                height: 5,
                bgcolor: theme.palette.primary.main,
              }}
            />

            <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
              {/* CARD HEADING */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 2,
                  mb: 3,
                }}
              >
                <Avatar
                  sx={{
                    width: 54,
                    height: 54,
                    bgcolor: theme.palette.primary.main,
                    color: theme.palette.primary.contrastText,
                  }}
                >
                  <UserRound size={25} />
                </Avatar>

                <Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: theme.palette.secondary.main,
                    }}
                  >
                    Personal Information
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{ color: theme.palette.text.secondary }}
                  >
                    Your basic account details.
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ mb: 3 }} />

              <Grid container spacing={3}>
                {/* FULL NAME */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="body2" sx={labelSx}>
                    Full Name
                  </Typography>

                  <Box sx={rowSx}>
                    <UserRound size={17} color={theme.palette.primary.dark} />

                    <Typography
                      sx={{
                        fontWeight: 600,
                        color: theme.palette.secondary.main,
                        fontSize: 15,
                      }}
                    >
                      {user?.name || "Not available"}
                    </Typography>
                  </Box>
                </Grid>

                {/* EMAIL */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="body2" sx={labelSx}>
                    Email Address
                  </Typography>

                  <Box sx={rowSx}>
                    <Mail size={17} color={theme.palette.primary.dark} />

                    <Typography
                      sx={{
                        fontWeight: 500,
                        color: theme.palette.secondary.main,
                        fontSize: 14,
                        overflowWrap: "anywhere",
                      }}
                    >
                      {user?.email || "Not available"}
                    </Typography>
                  </Box>
                </Grid>

                {/* PHONE */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="body2" sx={labelSx}>
                    Phone Number
                  </Typography>

                  <Box sx={rowSx}>
                    <Phone size={17} color={theme.palette.primary.dark} />

                    <Typography
                      sx={{
                        fontWeight: 500,
                        color: theme.palette.secondary.main,
                        fontSize: 14,
                      }}
                    >
                      {user?.phone || "Not available"}
                    </Typography>
                  </Box>
                </Grid>

                {/* ACCOUNT TYPE */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="body2" sx={labelSx}>
                    Account Type
                  </Typography>

                  <Box sx={rowSx}>
                    <HeartHandshake
                      size={17}
                      color={theme.palette.primary.dark}
                    />

                    <Typography
                      sx={{
                        fontWeight: 600,
                        color: theme.palette.secondary.main,
                        fontSize: 14,
                      }}
                    >
                      CareConnect Member
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* ACTIVITIES HEADING */}
        <Grid size={{ xs: 12 }}>
          <Box sx={{ mt: 1, mb: 0.5 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: theme.palette.secondary.main,
                mb: 0.5,
              }}
            >
              Your Activities
            </Typography>

            <Typography
              variant="body2"
              sx={{ color: theme.palette.text.secondary }}
            >
              Quickly access and manage your activities.
            </Typography>
          </Box>
        </Grid>

        {/* CLICKABLE ACCOUNT CARDS */}
        {accountCards.map((item) => {
          const Icon = item.icon;

          return (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={item.title}>
              <Card
                elevation={0}
                onClick={() => navigate(item.path)}
                sx={{
                  height: "100%",
                  border: 1,
                  borderColor: theme.palette.divider,
                  borderRadius: 4,
                  cursor: "pointer",
                  transition: "all 0.25s ease",

                  "&:hover": {
                    borderColor: theme.palette.primary.main,
                    transform: "translateY(-4px)",
                    boxShadow: theme.shadows[3],
                  },
                }}
              >
                <CardContent
                  sx={{
                    p: 3,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    "&:last-child": { pb: 3 },
                  }}
                >
                  {/* ICON + ARROW ROW */}
                  <Box
                    sx={{
                      width: "100%",
                      mb: 2.5,
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Avatar
                      variant="rounded"
                      sx={{
                        width: 44,
                        height: 44,
                        bgcolor: theme.palette.primary.light,
                        color: theme.palette.secondary.main,
                        border: 1,
                        borderColor: theme.palette.primary.main,
                        borderRadius: 2,
                      }}
                    >
                      <Icon size={22} />
                    </Avatar>

                    <ArrowUpRight
                      size={20}
                      color={theme.palette.primary.dark}
                    />
                  </Box>

                  {/* TITLE */}
                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: theme.palette.secondary.main,
                      fontSize: 15,
                      lineHeight: 1.4,
                      mb: 1,
                      textAlign: "left",
                    }}
                  >
                    {item.title}
                  </Typography>

                  {/* DESCRIPTION */}
                  <Typography
                    variant="body2"
                    sx={{
                      color: theme.palette.text.secondary,
                      lineHeight: 1.6,
                      fontSize: 13,
                      textAlign: "left",
                    }}
                  >
                    {item.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default MyProfile;