import { useEffect } from "react";

import {
  Box,
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  Typography,
  CircularProgress,
} from "@mui/material";

import {
  Users,
  HandHeart,
  Megaphone,
  ClipboardList,
  BriefcaseBusiness,
  LifeBuoy,
  CircleCheck,
  Clock,
  CheckCircle2,
  HeartHandshake,
} from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import { getCampaignsThunk } from "../../store/slice/campaignCrud.slice";
import { getDonationRecordsThunk } from "../../store/slice/donationCrud.slice";
import { getOpportunityApplicationsThunk } from "../../store/slice/opportunityApplicationCrud.slice";
import { getOpportunitiesThunk } from "../../store/slice/opportunityCrud.slice";
import { getSupportRequestsThunk } from "../../store/slice/supportRequestCrud.slice";
import { getAdminUsersThunk } from "../../store/slice/userManangement.slice";

const Dashboard = () => {
  const dispatch = useAppDispatch();

  // ---------------- REDUX STATES ----------------

  const {
    // adminUsers,
    pagination: userPagination,
    isLoading: usersLoading,
  } = useAppSelector((state) => state.userManagement);

  const {
    campaigns,
    pagination: campaignPagination,
    isLoading: campaignsLoading,
  } = useAppSelector((state) => state.campaignCrud);

  const {
    donationRecords,
    pagination: donationPagination,
    isLoading: donationsLoading,
  } = useAppSelector((state) => state.donationCrud);

  const {
    applications,
    total: totalApplications,
    isLoading: applicationsLoading,
  } = useAppSelector((state) => state.opportunityApplicationCrud);

  const {
    // opportunities,
    pagination: opportunityPagination,
    isLoading: opportunitiesLoading,
  } = useAppSelector((state) => state.opportunityCrud);

  const {
    supportRequests,
    totalItems: totalSupportRequests,
    isLoading: supportLoading,
  } = useAppSelector((state) => state.supportRequest);

  // ---------------- FETCH DASHBOARD DATA ----------------

  useEffect(() => {
    dispatch(getAdminUsersThunk({ page: 1, limit: 100 }));

    dispatch(getCampaignsThunk({ page: 1, limit: 100 }));

    dispatch(getDonationRecordsThunk({ page: 1, limit: 100 }));

    dispatch(
      getOpportunityApplicationsThunk({
        page: 1,
        limit: 100,
      }),
    );

    dispatch(getOpportunitiesThunk({ page: 1, limit: 100 }));

    dispatch(getSupportRequestsThunk({ page: 1, limit: 100 }));
  }, [dispatch]);

  // ---------------- LOADING ----------------

  const isDashboardLoading =
    usersLoading ||
    campaignsLoading ||
    donationsLoading ||
    applicationsLoading ||
    opportunitiesLoading ||
    supportLoading;

  // ---------------- SUMMARY CALCULATIONS ----------------

  const activeCampaigns = campaigns.filter(
    (campaign) => campaign.status === "active",
  ).length;

  const successfulDonations = donationRecords.filter(
    (donation) => donation.paymentStatus === "success",
  ).length;

  const pendingApplications = applications.filter(
    (application) => application.status === "pending",
  ).length;

  const resolvedRequests = supportRequests.filter(
    (request) => request.status === "resolved",
  ).length;

  // ---------------- FORMAT NUMBER ----------------

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat("en-IN").format(value);
  };

  // ---------------- MAIN SUMMARY CARDS ----------------

  const mainStats = [
    {
      title: "Total Users",
      value: userPagination.totalItems,
      subtitle: "Registered non-admin users",
      icon: Users,
      color: "#2563EB",
      background: "#EFF6FF",
    },
    {
      title: "Total Donations",
      value: donationPagination.totalItems,
      subtitle: "All recorded donations",
      icon: HandHeart,
      color: "#15803D",
      background: "#DCFCE7",
    },
    {
      title: "Total Campaigns",
      value: campaignPagination.totalItems,
      subtitle: "All created campaigns",
      icon: Megaphone,
      color: "#D97706",
      background: "#FEF3C7",
    },
    {
      title: "Volunteer Applications",
      value: totalApplications,
      subtitle: "Total applications received",
      icon: HeartHandshake,
      color: "#7C3AED",
      background: "#F3E8FF",
    },
    {
      title: "Total Opportunities",
      value: opportunityPagination.totalItems,
      subtitle: "Volunteer and career opportunities",
      icon: BriefcaseBusiness,
      color: "#0891B2",
      background: "#CFFAFE",
    },
    {
      title: "Support Requests",
      value: totalSupportRequests,
      subtitle: "Total submitted requests",
      icon: LifeBuoy,
      color: "#DB2777",
      background: "#FCE7F3",
    },
  ];

  // ---------------- SECONDARY SUMMARY CARDS ----------------

  const secondaryStats = [
    {
      title: "Active Campaigns",
      value: activeCampaigns,
      subtitle: "In the loaded campaign records",
      icon: CircleCheck,
      color: "#15803D",
    },
    {
      title: "Successful Donations",
      value: successfulDonations,
      subtitle: "In the loaded donation records",
      icon: CheckCircle2,
      color: "#2563EB",
    },
    {
      title: "Pending Applications",
      value: pendingApplications,
      subtitle: "Awaiting review in loaded records",
      icon: Clock,
      color: "#D97706",
    },
    {
      title: "Resolved Requests",
      value: resolvedRequests,
      subtitle: "In the loaded support requests",
      icon: ClipboardList,
      color: "#7C3AED",
    },
  ];

  // ---------------- REUSABLE MAIN CARD ----------------

  const SummaryCard = ({ item }: { item: (typeof mainStats)[number] }) => {
    const Icon = item.icon;

    return (
      <Card
        elevation={0}
        sx={{
          height: "100%",
          border: "1px solid #E5E7EB",
          borderRadius: 3,
          transition: "all 0.25s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
          },
        }}
      >
        <CardContent sx={{ p: 2.5 }}>
          <Stack
            sx={{
              direction: "row",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: "#737373",
                  mb: 1.5,
                }}
              >
                {item.title}
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  color: "#171717",
                  mb: 0.8,
                }}
              >
                {isDashboardLoading ? (
                  <CircularProgress size={24} />
                ) : (
                  formatNumber(item.value)
                )}
              </Typography>

              <Typography
                sx={{
                  fontSize: 12,
                  color: "#737373",
                  lineHeight: 1.5,
                }}
              >
                {item.subtitle}
              </Typography>
            </Box>

            <Box
              sx={{
                width: 46,
                height: 46,
                borderRadius: 2.5,
                backgroundColor: item.background,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Icon size={23} color={item.color} />
            </Box>
          </Stack>
        </CardContent>
      </Card>
    );
  };

  // ---------------- REUSABLE SECONDARY CARD ----------------

  const SmallSummaryCard = ({
    item,
  }: {
    item: (typeof secondaryStats)[number];
  }) => {
    const Icon = item.icon;

    return (
      <Card
        elevation={0}
        sx={{
          border: "1px solid #E5E7EB",
          borderRadius: 3,
          height: "100%",
        }}
      >
        <CardContent sx={{ p: 2 }}>
          <Stack sx={{ direction: "row", alignItems: "center" }} spacing={1.5}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                backgroundColor: "#F5F5F5",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Icon size={21} color={item.color} />
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: 13,
                  color: "#737373",
                  fontWeight: 500,
                }}
              >
                {item.title}
              </Typography>

              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: "#171717",
                  mt: 0.3,
                }}
              >
                {isDashboardLoading ? "..." : formatNumber(item.value)}
              </Typography>
            </Box>
          </Stack>

          <Typography
            sx={{
              fontSize: 11,
              color: "#737373",
              mt: 1.5,
            }}
          >
            {item.subtitle}
          </Typography>
        </CardContent>
      </Card>
    );
  };

  // ---------------- UI ----------------

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#FAFAFA",
        py: 3,
      }}
    >
      <Container maxWidth="xl">
        {/* HEADER */}

        <Box sx={{ mb: 3.5 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: "#171717",
              // fontFamily: "Fredoka",
              mb: 0.7,
            }}
          >
            Dashboard
          </Typography>

          <Typography
            sx={{
              fontSize: 14,
              color: "#737373",
            }}
          >
            Welcome back! Here's an overview of your CareConnect activities and updates.
          </Typography>
        </Box>

        {/* MAIN SUMMARY */}

        <Box sx={{ mb: 4 }}>
          <Typography
            sx={{
              fontSize: 17,
              fontWeight: 700,
              color: "#262626",
              mb: 2,
            }}
          >
            Overall Summary
          </Typography>

          <Grid container spacing={2.5}>
            {mainStats.map((item) => (
              <Grid key={item.title} size={{ xs: 12, sm: 6, lg: 4 }}>
                <SummaryCard item={item} />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* SECONDARY SUMMARY */}

        <Box>
          <Typography
            sx={{
              fontSize: 17,
              fontWeight: 700,
              color: "#262626",
              mb: 2,
            }}
          >
            Activity Overview
          </Typography>

          <Grid container spacing={2.5}>
            {secondaryStats.map((item) => (
              <Grid key={item.title} size={{ xs: 12, sm: 6, lg: 3 }}>
                <SmallSummaryCard item={item} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Dashboard;
