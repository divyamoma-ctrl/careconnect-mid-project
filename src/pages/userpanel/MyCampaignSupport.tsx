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
  HeartHandshake,
  CalendarDays,
  IndianRupee,
  MessageSquare,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { getCampaignSupportRecordsThunk } from "../../store/slice/campaignSupport.slice";
import { getCampaignsThunk } from "../../store/slice/campaignCrud.slice";
import { useNavigate } from "react-router-dom";

const MyCampaignSupport = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const navigate = useNavigate()

  // AUTH STATE
  const { user } = useAppSelector((state) => state.auth);

  // CAMPAIGN SUPPORT STATE
  const {
    campaignSupportRecords,
    isLoading: supportLoading,
    isError,
  } = useAppSelector((state) => state.campaignSupport);

  // CAMPAIGN STATE
  const { campaigns, isLoading: campaignLoading } = useAppSelector(
    (state) => state.campaignCrud,
  );

  // FETCH DATA
  useEffect(() => {
    if (user?.$id) {
      dispatch(
        getCampaignSupportRecordsThunk({
          page: 1,
          limit: 100,
        }),
      );

      dispatch(
        getCampaignsThunk({
          page: 1,
          limit: 100,
        }),
      );
    }
  }, [dispatch, user?.$id]);

  // FILTER CURRENT USER'S SUPPORT RECORDS
  const mySupports = useMemo(() => {
    return campaignSupportRecords.filter(
      (record) => record.userId === user?.$id,
    );
  }, [campaignSupportRecords, user?.$id]);

  // GET CAMPAIGN TITLE
  const getCampaignTitle = (campaignId: string) => {
    const campaign = campaigns.find((item) => item.$id === campaignId);

    return campaign?.title || "Campaign details unavailable";
  };

  // FORMAT DATE
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // PAYMENT STATUS COLORS
  const getStatusColor = (status: "pending" | "success" | "failed") => {
    switch (status) {
      case "success":
        return {
          backgroundColor: theme.palette.success.light,
          color: theme.palette.success.dark,
          accent: theme.palette.success.main,
        };

      case "failed":
        return {
          backgroundColor: theme.palette.error.light,
          color: theme.palette.error.dark,
          accent: theme.palette.error.main,
        };

      default:
        return {
          backgroundColor: theme.palette.warning.light,
          color: theme.palette.warning.dark,
          accent: theme.palette.warning.main,
        };
    }
  };

  const isLoading = supportLoading || campaignLoading;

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
          variant="h4"
          sx={{
            fontWeight: 700,
            color: theme.palette.secondary.main,
            mb: 1,
            fontSize: { xs: 26, md: 32 },
          }}
        >
          My Campaign Support
        </Typography>

        <Typography
          sx={{
            color: theme.palette.text.secondary,
            fontSize: 14,
          }}
        >
          View the campaigns you have supported.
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
      variant="h4"
      sx={{
        fontWeight: 700,
        color: theme.palette.secondary.main,
        mb: 1,
        fontSize: { xs: 26, md: 32 },
      }}
    >
      My Campaign Support
    </Typography>

    <Typography
      sx={{
        color: theme.palette.text.secondary,
        fontSize: 14,
      }}
    >
      View the campaigns you have supported.
    </Typography>
  </Box>

  <Button
    variant="contained"
    onClick={() => navigate("/campaigns")}
    startIcon={<HeartHandshake size={18} />}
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
    Support More Campaigns
  </Button>
</Stack>

      {/* LOADING */}
      {isLoading && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
          <CircularProgress color="primary" />
        </Box>
      )}

      {/* ERROR */}
      {!isLoading && isError && (
        <Card
          elevation={0}
          sx={{
            border: 1,
            borderColor: theme.palette.error.main,
            borderRadius: 3,
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography color="error" sx={{ fontWeight: 600 }}>
              Failed to fetch your campaign support records.
            </Typography>
          </CardContent>
        </Card>
      )}

      {/* EMPTY STATE */}
      {!isLoading && !isError && mySupports.length === 0 && (
        <Card
          elevation={0}
          sx={{
            border: 1,
            borderColor: theme.palette.divider,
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
              borderRadius: 3,
            }}
          >
            <HeartHandshake size={30} />
          </Avatar>

          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: theme.palette.secondary.main,
              mb: 1,
            }}
          >
            No Campaign Support Yet
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: theme.palette.text.secondary,
              maxWidth: 380,
              mx: "auto",
              lineHeight: 1.6,
            }}
          >
            Your campaign support records will appear here once you support a
            campaign.
          </Typography>
        </Card>
      )}

      {/* SUPPORT RECORDS */}
      {!isLoading && !isError && mySupports.length > 0 && (
        <Grid container spacing={3}>
          {mySupports.map((record) => {
            const statusStyle = getStatusColor(record.paymentStatus);

            const campaign = campaigns.find(
              (item) => item.$id === record.campaignId,
            );

            return (
              <Grid key={record.$id} size={{ xs: 12, md: 6 }}>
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
                    outline: "none",
                    transition: "all 0.25s ease",

                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: theme.shadows[3],
                    },
                  }}
                >
                  {/* STATUS ACCENT BAR */}
                  <Box
                    sx={{ height: 5, bgcolor: theme.palette.primary.main }}
                  />

                  {/* CAMPAIGN IMAGE */}
                  {campaign?.imageurl && (
                    <Box
                      component="img"
                      src={campaign.imageurl}
                      alt={campaign.title}
                      sx={{
                        width: "100%",
                        height: 190,
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  )}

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
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: 2,
                      }}
                    >
                      <Box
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
                            borderRadius: 2,
                          }}
                        >
                          <HeartHandshake size={22} />
                        </Avatar>

                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            sx={{
                              color: theme.palette.text.secondary,
                              fontSize: 12,
                              mb: 0.25,
                            }}
                          >
                            Campaign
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
                            {getCampaignTitle(record.campaignId)}
                          </Typography>
                        </Box>
                      </Box>

                      <Chip
                        label={record.paymentStatus.toUpperCase()}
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
                    </Box>

                    <Divider sx={{ my: 2.5 }} />

                    {/* DETAILS GRID */}
                    <Grid container spacing={2.5}>
                      {/* AMOUNT */}
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography variant="body2" sx={labelSx}>
                          Amount Supported
                        </Typography>

                        <Box sx={rowSx}>
                          <IndianRupee
                            size={18}
                            color={theme.palette.success.main}
                          />
                          <Typography
                            sx={{
                              fontWeight: 700,
                              color: theme.palette.success.dark,
                              fontSize: 18,
                            }}
                          >
                            {record.amount.toLocaleString("en-IN")}
                          </Typography>
                        </Box>
                      </Grid>

                      {/* SUPPORT DATE */}
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography variant="body2" sx={labelSx}>
                          Supported On
                        </Typography>

                        <Box sx={rowSx}>
                          <CalendarDays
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
                            {formatDate(record.$createdAt)}
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>

                    {/* MESSAGE */}
                    {record.message && (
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
                        <Box sx={{ ...rowSx, mb: 1 }}>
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
                        </Box>

                        <Typography
                          variant="body2"
                          sx={{
                            color: theme.palette.text.secondary,
                            lineHeight: 1.7,
                            fontSize: 13,
                            overflowWrap: "anywhere",
                          }}
                        >
                          {record.message}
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

export default MyCampaignSupport;
