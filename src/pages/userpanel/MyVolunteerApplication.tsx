




import { useEffect, useMemo } from "react";

import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  Grid,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";

import {
  BriefcaseBusiness,
  CalendarDays,
  Mail,
  Phone,
  Clock,
  GraduationCap,
  MessageSquare,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { getOpportunityApplicationsThunk } from "../../store/slice/opportunityApplicationCrud.slice";
import { getOpportunitiesThunk } from "../../store/slice/opportunityCrud.slice";
import { useNavigate } from "react-router-dom";

const MyVolunteerApplication = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const navigate = useNavigate()

  // AUTH STATE
  const { user } = useAppSelector((state) => state.auth);

  // APPLICATION STATE
  const {
    applications,
    isLoading: applicationLoading,
    isError,
    error,
  } = useAppSelector((state) => state.opportunityApplicationCrud);

  // OPPORTUNITY STATE
  const { opportunities, isLoading: opportunityLoading } = useAppSelector(
    (state) => state.opportunityCrud,
  );

  // FETCH APPLICATIONS AND OPPORTUNITIES
  useEffect(() => {
    if (user?.$id) {
      dispatch(
        getOpportunityApplicationsThunk({
          page: 1,
          limit: 100,
        }),
      );

      dispatch(
        getOpportunitiesThunk({
          page: 1,
          limit: 100,
        }),
      );
    }
  }, [dispatch, user?.$id]);

  // FILTER LOGGED-IN USER APPLICATIONS
  const myApplications = useMemo(() => {
    return applications.filter(
      (application) => application.userId === user?.$id,
    );
  }, [applications, user?.$id]);

  // GET OPPORTUNITY TITLE
  const getOpportunityTitle = (opportunityId: string) => {
    const opportunity = opportunities.find(
      (item) => item.$id === opportunityId,
    );

    return opportunity?.title || "Opportunity details unavailable";
  };

  // FORMAT DATE
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // SPLIT SKILLS INTO CHIPS
  const getSkillList = (skills?: string) => {
    if (!skills) return [];
    return skills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);
  };

  // STATUS COLORS
  const getStatusColor = (
    status: "pending" | "reviewed" | "accepted" | "rejected",
  ) => {
    switch (status) {
      case "accepted":
        return {
          backgroundColor: theme.palette.success.light,
          color: theme.palette.success.dark,
          accent: theme.palette.success.main,
        };

      case "rejected":
        return {
          backgroundColor: theme.palette.error.light,
          color: theme.palette.error.dark,
          accent: theme.palette.error.main,
        };

      case "reviewed":
        return {
          backgroundColor: theme.palette.info.light,
          color: theme.palette.info.dark,
          accent: theme.palette.info.main,
        };

      default:
        return {
          backgroundColor: theme.palette.warning.light,
          color: theme.palette.warning.dark,
          accent: theme.palette.warning.main,
        };
    }
  };

  const isLoading = applicationLoading || opportunityLoading;

  // COMMON STYLES
  const labelSx = {
    color: theme.palette.text.secondary,
    mb: 0.75,
    fontSize: 13,
    fontWeight: 400,
  };

  const valueSx = {
    fontWeight: 500,
    color: theme.palette.secondary.main,
    fontSize: 14,
    overflowWrap: "anywhere",
  };

  const rowCenterSx = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 1,
  };

  return (
    <Box sx={{ maxWidth: 1200, mx: "auto", pb: 4 }}>
      {/* PAGE HEADING */}
      {/* <Box sx={{ mb: 4 }}>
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
          sx={{
            fontWeight: 700,
            color: theme.palette.secondary.main,
            mb: 1,
            fontSize: { xs: 26, md: 32 },
            lineHeight: 1.2,
          }}
        >
          My Volunteer Applications
        </Typography>

        <Typography
          sx={{
            color: theme.palette.text.secondary,
            fontSize: 14,
          }}
        >
          Track the status of your volunteer applications.
        </Typography>
      </Box> */}
      {/* PAGE HEADING */}
<Stack
  sx={{
    display: "flex",
    flexDirection: { xs: "column", sm: "row" },
    justifyContent: "space-between",
    alignItems: { xs: "flex-start", sm: "center" },
    gap: 2,
    mb: 4,
  }}
>
  <Box>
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
      sx={{
        fontWeight: 700,
        color: theme.palette.secondary.main,
        mb: 1,
        fontSize: { xs: 26, md: 32 },
        lineHeight: 1.2,
      }}
    >
      My Volunteer Applications
    </Typography>

    <Typography
      sx={{
        color: theme.palette.text.secondary,
        fontSize: 14,
      }}
    >
      Track the status of your volunteer applications.
    </Typography>
  </Box>

  <Button
    variant="contained"
    onClick={() => navigate("/volunteer")}
    startIcon={<BriefcaseBusiness size={18} />}
    sx={{
      bgcolor: "#FACC15",
      color: "#171717",
      fontWeight: 700,
      px: 2.5,
      py: 1.2,
      borderRadius: 2,
      textTransform: "none",
      whiteSpace: "nowrap",
      "&:hover": {
        bgcolor: "#EAB308",
      },
    }}
  >
    Explore Opportunities
  </Button>
</Stack>

      {/* LOADING */}
      {isLoading && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            py: 8,
          }}
        >
          <CircularProgress color="primary" />
        </Box>
      )}

      {/* ERROR */}
      {!isLoading && isError && (
        <Card
          elevation={0}
          sx={{
            border: 1,
            borderColor: "#F5B800",
            borderRadius: 3,
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography
              sx={{ color: "error.main", fontWeight: 600, fontSize: 14 }}
            >
              {error || "Failed to fetch your applications."}
            </Typography>
          </CardContent>
        </Card>
      )}

      {/* EMPTY STATE */}
      {!isLoading && !isError && myApplications.length === 0 && (
        <Card
          elevation={0}
          sx={{
            border: 1,
            borderColor: "#F5B800",
            borderRadius: 3,
            textAlign: "center",
            py: 7,
            px: 2,
          }}
        >
          <Avatar
            variant="rounded"
            sx={{
              width: 64,
              height: 64,
              mx: "auto",
              mb: 2,
              bgcolor: theme.palette.primary.light,
              color: theme.palette.secondary.main,
              border: 1,
              borderColor: theme.palette.primary.main,
              borderRadius: 3,
            }}
          >
            <BriefcaseBusiness size={30} />
          </Avatar>

          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 20,
              color: theme.palette.secondary.main,
              mb: 1,
            }}
          >
            No Applications Yet
          </Typography>

          <Typography
            sx={{
              color: theme.palette.text.secondary,
              fontSize: 14,
              maxWidth: 380,
              mx: "auto",
              lineHeight: 1.6,
            }}
          >
            Your volunteer applications will appear here once you apply for an
            opportunity.
          </Typography>
        </Card>
      )}

      {/* APPLICATION CARDS */}
      {!isLoading && !isError && myApplications.length > 0 && (
        <Grid container spacing={3}>
          {myApplications.map((application) => {
            const statusStyle = getStatusColor(application.status);
            const skillList = getSkillList(application.skills);

            return (
              <Grid key={application.$id} size={{ xs: 12, md: 6 }}>
                <Card
                  elevation={0}
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    border: 1,
                    borderColor: theme.palette.divider,
                    borderRadius: 3,
                    bgcolor: theme.palette.background.paper,
                    overflow: "hidden",
                    transition: "all 0.25s ease",

                    "&:hover": {
                      borderColor: theme.palette.primary.main,
                      transform: "translateY(-4px)",
                      boxShadow: theme.shadows[3],
                    },
                  }}
                >
                  {/* STATUS ACCENT BAR */}
                  <Box sx={{ height: 5, bgcolor: "#F5B800" }} />

                  <CardContent
                    sx={{
                      p: { xs: 2.5, md: 3 },
                      flexGrow: 1,
                      display: "flex",
                      flexDirection: "column",
                      "&:last-child": { pb: { xs: 2.5, md: 3 } },
                    }}
                  >
                    {/* CARD HEADER */}
                    <Stack
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: 2,
                      }}
                    >
                      <Stack
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 1.5,
                          flex: 1,
                          minWidth: 0,
                        }}
                      >
                        <Avatar
                          variant="rounded"
                          sx={{
                            width: 46,
                            height: 46,
                            bgcolor: theme.palette.primary.light,
                            color: theme.palette.secondary.main,
                            border: 1,
                            borderColor: theme.palette.primary.main,
                            borderRadius: 2,
                          }}
                        >
                          <BriefcaseBusiness size={22} />
                        </Avatar>

                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            sx={{
                              color: theme.palette.text.secondary,
                              fontSize: 12,
                              fontWeight: 400,
                              mb: 0.25,
                            }}
                          >
                            Volunteer role
                          </Typography>

                          <Typography
                            sx={{
                              fontWeight: 700,
                              color: theme.palette.secondary.main,
                              fontSize: 16,
                              lineHeight: 1.4,
                              overflowWrap: "anywhere",
                            }}
                          >
                            {getOpportunityTitle(application.opportunityId)}
                          </Typography>
                        </Box>
                      </Stack>

                      <Chip
                        label={application.status.toUpperCase()}
                        size="small"
                        sx={{
                          fontWeight: 700,
                          fontSize: "0.68rem",
                          letterSpacing: 0.4,
                          borderRadius: 1.5,
                          flexShrink: 0,
                          backgroundColor: statusStyle.backgroundColor,
                          color: statusStyle.color,
                        }}
                      />
                    </Stack>

                    <Divider sx={{ my: 2.5 }} />

                    {/* DETAILS GRID */}
                    <Grid container spacing={2.5}>
                      {/* EMAIL */}
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography sx={labelSx}>Email Address</Typography>

                        <Stack sx={rowCenterSx}>
                          <Mail size={17} color={theme.palette.primary.dark} />
                          <Typography sx={valueSx}>
                            {application.email || "Not available"}
                          </Typography>
                        </Stack>
                      </Grid>

                      {/* PHONE */}
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography sx={labelSx}>Phone Number</Typography>

                        <Stack sx={rowCenterSx}>
                          <Phone size={17} color={theme.palette.primary.dark} />
                          <Typography sx={valueSx}>
                            {application.phone || "Not available"}
                          </Typography>
                        </Stack>
                      </Grid>

                      {/* AVAILABILITY */}
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography sx={labelSx}>Availability</Typography>

                        <Stack sx={rowCenterSx}>
                          <Clock size={17} color={theme.palette.primary.dark} />
                          <Typography sx={valueSx}>
                            {application.availability || "Not available"}
                          </Typography>
                        </Stack>
                      </Grid>

                      {/* APPLIED ON */}
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography sx={labelSx}>Applied On</Typography>

                        <Stack sx={rowCenterSx}>
                          <CalendarDays
                            size={17}
                            color={theme.palette.primary.dark}
                          />
                          <Typography sx={{ ...valueSx, fontWeight: 600 }}>
                            {formatDate(application.$createdAt)}
                          </Typography>
                        </Stack>
                      </Grid>
                    </Grid>

                    {/* SKILLS */}
                    {skillList.length > 0 && (
                      <Box sx={{ mt: 2.5 }}>
                        <Typography sx={labelSx}>Skills & Expertise</Typography>

                        <Stack
                          sx={{
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "flex-start",
                            gap: 1,
                          }}
                        >
                          <Box sx={{ pt: 0.4 }}>
                            <GraduationCap
                              size={17}
                              color={theme.palette.primary.dark}
                            />
                          </Box>

                          <Stack
                            sx={{
                              display: "flex",
                              flexDirection: "row",
                              flexWrap: "wrap",
                              gap: 0.75,
                            }}
                          >
                            {skillList.map((skill) => (
                              <Chip
                                key={skill}
                                label={skill}
                                size="small"
                                variant="outlined"
                                sx={{
                                  borderRadius: 1.5,
                                  fontWeight: 500,
                                  fontSize: 12,
                                  color: theme.palette.secondary.main,
                                  borderColor: theme.palette.primary.main,
                                  bgcolor: theme.palette.primary.light,
                                }}
                              />
                            ))}
                          </Stack>
                        </Stack>
                      </Box>
                    )}

                    {/* MESSAGE */}
                    {application.message && (
                      <Box
                        sx={{
                          mt: 2.5,
                          p: 2,
                          borderRadius: 2,
                          border: 1,
                          borderColor: theme.palette.divider,
                          bgcolor: theme.palette.action.hover,
                        }}
                      >
                        <Stack
                          sx={{
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 1,
                            mb: 1,
                          }}
                        >
                          <MessageSquare
                            size={17}
                            color={theme.palette.primary.dark}
                          />

                          <Typography
                            sx={{
                              fontWeight: 700,
                              color: theme.palette.secondary.main,
                              fontSize: 13,
                            }}
                          >
                            Your Message
                          </Typography>
                        </Stack>

                        <Typography
                          sx={{
                            color: theme.palette.text.secondary,
                            lineHeight: 1.7,
                            fontSize: 13,
                            fontWeight: 400,
                            overflowWrap: "anywhere",
                          }}
                        >
                          {application.message}
                        </Typography>
                      </Box>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}
    </Box>
  );
};

export default MyVolunteerApplication;





