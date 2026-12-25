
import { useEffect } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import {
  HeartHandshake,
  ReceiptText,
  CalendarDays,
  IndianRupee,
  Clock3,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import { getUserDonationRecordsThunk } from "../../store/slice/donationCrud.slice";
import { useNavigate } from "react-router-dom";

// PAYMENT STATUS COLOR

const getStatusColor = (
  status: string,
): "success" | "warning" | "error" | "default" => {
  switch (status) {
    case "success":
      return "success";

    case "pending":
      return "warning";

    case "failed":
      return "error";

    default:
      return "default";
  }
};

// PAYMENT STATUS ICON

const getStatusIcon = (status: string) => {
  switch (status) {
    case "success":
      return <CheckCircle2 size={15} />;

    case "pending":
      return <Clock3 size={15} />;

    case "failed":
      return <XCircle size={15} />;

    default:
      return <ReceiptText size={15} />;
  }
};

// FORMAT DATE

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

// MY DONATIONS COMPONENT

const MyDonations = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const {
    userDonationRecords,
    isLoading,
    isError,
  } = useAppSelector((state) => state.donationCrud);

  // FETCH USER DONATIONS

  useEffect(() => {
    dispatch(
      getUserDonationRecordsThunk({
        page: 1,
        limit: 100,
      }),
    );
  }, [dispatch]);

  // TOTAL CONTRIBUTIONS

  const totalContributions = userDonationRecords.length;

  // SUCCESSFUL DONATION AMOUNT

  const successfulAmount = userDonationRecords
    .filter((donation) => donation.paymentStatus === "success")
    .reduce(
      (total, donation) => total + Number(donation.amount),
      0,
    );

  // SORT NEWEST DONATIONS FIRST

  const sortedDonations = [...userDonationRecords].sort(
    (a, b) =>
      new Date(b.$createdAt).getTime() -
      new Date(a.$createdAt).getTime(),
  );

  return (
    <Container
      maxWidth="lg"
      sx={{
        py: { xs: 3, md: 4 },
        px: { xs: 2, md: 3 },
      }}
    >
      {/* PAGE HEADER */}

      {/* <Box sx={{ mb: 4 }}>
        <Stack
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 1.5,
            mb: 1.5,
          }}
        >
          <Box
            sx={{
              width: 52,
              height: 52,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "#FEF3C7",
              color: "#CA8A04",
              borderRadius: 3,
            }}
          >
            <HeartHandshake size={29} />
          </Box>

          <Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: "#202B3C",
                fontSize: { xs: "1.65rem", sm: "2rem" },
              }}
            >
              My Donations
            </Typography>

            <Typography
              sx={{
                color: "text.secondary",
                fontSize: "0.875rem",
              }}
            >
              Every contribution creates a brighter future.
            </Typography>
          </Box>
        </Stack>

        <Typography
          sx={{
            color: "#64748B",
            fontSize: "0.95rem",
            lineHeight: 1.7,
            maxWidth: 650,
          }}
        >
          Thank you for being a part of CareConnect. Here you can
          view your contributions and track your donation history.
        </Typography>
      </Box> */}

      {/* PAGE HEADER */}

<Stack
  sx={{
    display: "flex",
    flexDirection: {
      xs: "column",
      sm: "row",
    },
    justifyContent: "space-between",
    alignItems: {
      xs: "flex-start",
      sm: "center",
    },
    gap: 2,
    mb: 4,
  }}
>
  <Box>
    <Stack
      sx={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 1.5,
        mb: 1.5,
      }}
    >
      <Box
        sx={{
          width: 52,
          height: 52,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "#FEF3C7",
          color: "#CA8A04",
          borderRadius: 3,
        }}
      >
        <HeartHandshake size={29} />
      </Box>

      <Box>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: "#202B3C",
            fontSize: { xs: "1.65rem", sm: "2rem" },
          }}
        >
          My Donations
        </Typography>

        <Typography
          sx={{
            color: "text.secondary",
            fontSize: "0.875rem",
          }}
        >
          Every contribution creates a brighter future.
        </Typography>
      </Box>
    </Stack>

    <Typography
      sx={{
        color: "#64748B",
        fontSize: "0.95rem",
        lineHeight: 1.7,
        maxWidth: 650,
      }}
    >
      Thank you for being a part of CareConnect. Here you can
      view your contributions and track your donation history.
    </Typography>
  </Box>

  <Button
    variant="contained"
    onClick={() => navigate("/donateNow")}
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
    <HeartHandshake size={18} style={{ marginRight: 8 }} />
    Donate Again
  </Button>
</Stack>

      {/* SUMMARY CARDS */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
          },
          gap: 2.5,
          mb: 5,
        }}
      >
        {/* TOTAL CONTRIBUTIONS */}

        <Card
          elevation={0}
          sx={{
            bgcolor: "#FEFCE8",
            border: "1px solid #FDE68A",
            borderRadius: 4,
            overflow: "hidden",
          }}
        >
          <CardContent
            sx={{
              p: 3,
              "&:last-child": { pb: 3 },
            }}
          >
            <Stack
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Box>
                <Typography
                  sx={{
                    color: "#78716C",
                    fontSize: "0.9rem",
                    fontWeight: 500,
                    mb: 1,
                  }}
                >
                  Total Contributions
                </Typography>

                <Typography
                  variant="h3"
                  sx={{
                    color: "#202B3C",
                    fontWeight: 800,
                  }}
                >
                  {totalContributions}
                </Typography>

                <Typography
                  sx={{
                    color: "#78716C",
                    fontSize: "0.8rem",
                    mt: 1,
                  }}
                >
                  Donations made by you
                </Typography>
              </Box>

              <Box
                sx={{
                  width: 58,
                  height: 58,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "#FACC15",
                  color: "#713F12",
                  borderRadius: 3,
                }}
              >
                <ReceiptText size={30} />
              </Box>
            </Stack>
          </CardContent>
        </Card>

        {/* SUCCESSFUL DONATIONS */}

        <Card
          elevation={0}
          sx={{
            bgcolor: "#F0FDF4",
            border: "1px solid #BBF7D0",
            borderRadius: 4,
            overflow: "hidden",
          }}
        >
          <CardContent
            sx={{
              p: 3,
              "&:last-child": { pb: 3 },
            }}
          >
            <Stack
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Box>
                <Typography
                  sx={{
                    color: "#64748B",
                    fontSize: "0.9rem",
                    fontWeight: 500,
                    mb: 1,
                  }}
                >
                  Successful Donations
                </Typography>

                <Typography
                  variant="h3"
                  sx={{
                    color: "#166534",
                    fontWeight: 800,
                    fontSize: { xs: "2rem", sm: "2.5rem" },
                  }}
                >
                  ₹{successfulAmount.toLocaleString("en-IN")}
                </Typography>

                <Typography
                  sx={{
                    color: "#64748B",
                    fontSize: "0.8rem",
                    mt: 1,
                  }}
                >
                  Total successfully recorded amount
                </Typography>
              </Box>

              <Box
                sx={{
                  width: 58,
                  height: 58,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "#DCFCE7",
                  color: "#15803D",
                  borderRadius: 3,
                }}
              >
                <HeartHandshake size={30} />
              </Box>
            </Stack>
          </CardContent>
        </Card>
      </Box>

      {/* DONATION HISTORY HEADING */}

      <Box sx={{ mb: 3 }}>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            color: "#202B3C",
            mb: 0.5,
          }}
        >
          Your Donation History
        </Typography>

        <Typography
          sx={{
            color: "text.secondary",
            fontSize: "0.875rem",
          }}
        >
          All your contributions in one place.
        </Typography>
      </Box>

      {/* LOADING */}

      {isLoading && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            py: 7,
            gap: 2,
          }}
        >
          <CircularProgress sx={{ color: "#CA8A04" }} />

          <Typography
            sx={{
              color: "text.secondary",
              fontSize: "0.9rem",
            }}
          >
            Loading your donation history...
          </Typography>
        </Box>
      )}

      {/* ERROR */}

      {!isLoading && isError && (
        <Card
          elevation={0}
          sx={{
            p: 4,
            textAlign: "center",
            borderRadius: 3,
            border: "1px solid #FECACA",
            bgcolor: "#FEF2F2",
          }}
        >
          <Typography
            sx={{
              color: "#B91C1C",
              mb: 2,
            }}
          >
            {isError}
          </Typography>

          <Button
            variant="contained"
            onClick={() =>
              dispatch(
                getUserDonationRecordsThunk({
                  page: 1,
                  limit: 100,
                }),
              )
            }
            sx={{
              bgcolor: "#202B3C",
              "&:hover": {
                bgcolor: "#334155",
              },
              textTransform: "none",
            }}
          >
            Try Again
          </Button>
        </Card>
      )}

      {/* EMPTY STATE */}

      {!isLoading &&
        !isError &&
        userDonationRecords.length === 0 && (
          <Card
            elevation={0}
            sx={{
              bgcolor: "#FEFCE8",
              border: "1px dashed #FACC15",
              borderRadius: 4,
              textAlign: "center",
              py: { xs: 5, md: 7 },
              px: 3,
            }}
          >
            <Box
              sx={{
                width: 80,
                height: 80,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "#FDE68A",
                color: "#92400E",
                borderRadius: "50%",
                mx: "auto",
                mb: 2.5,
              }}
            >
              <HeartHandshake size={40} />
            </Box>

            <Typography
              variant="h6"
              sx={{
                color: "#202B3C",
                fontWeight: 700,
                mb: 1,
              }}
            >
              Your Donation Journey Starts Here!
            </Typography>

            <Typography
              sx={{
                color: "#78716C",
                fontSize: "0.9rem",
                maxWidth: 420,
                mx: "auto",
                lineHeight: 1.7,
              }}
            >
              You haven't made any donations yet. Your kindness
              can help create a better future for women and children.
              Every little contribution matters!
            </Typography>
          </Card>
        )}

      {/* DONATION HISTORY CARDS */}

      {!isLoading &&
        !isError &&
        sortedDonations.length > 0 && (
          <Stack
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2.5,
            }}
          >
            {sortedDonations.map((donation, index) => (
              <Card
                key={donation.$id}
                elevation={0}
                sx={{
                  border: "1px solid #E5E7EB",
                  borderRadius: 4,
                  transition: "all 0.25s ease",
                  "&:hover": {
                    borderColor: "#FACC15",
                    boxShadow: "0 8px 24px rgba(32, 43, 60, 0.07)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <CardContent
                  sx={{
                    p: { xs: 2, sm: 3 },
                    "&:last-child": { pb: { xs: 2, sm: 3 } },
                  }}
                >
                  {/* CARD HEADER */}

                  <Stack
                    sx={{
                      display: "flex",
                      flexDirection: {
                        xs: "column",
                        sm: "row",
                      },
                      justifyContent: "space-between",
                      alignItems: {
                        xs: "flex-start",
                        sm: "center",
                      },
                      gap: 2,
                      mb: 2.5,
                    }}
                  >
                    <Stack
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 1.5,
                      }}
                    >
                      <Box
                        sx={{
                          width: 45,
                          height: 45,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          bgcolor: "#FEF3C7",
                          color: "#CA8A04",
                          borderRadius: 2.5,
                          flexShrink: 0,
                        }}
                      >
                        <HeartHandshake size={24} />
                      </Box>

                      <Box>
                        <Typography
                          sx={{
                            color: "#202B3C",
                            fontWeight: 700,
                            fontSize: "1rem",
                          }}
                        >
                          Donation #{index + 1}
                        </Typography>

                        <Typography
                          sx={{
                            color: "text.secondary",
                            fontSize: "0.75rem",
                          }}
                        >
                          CareConnect Contribution
                        </Typography>
                      </Box>
                    </Stack>

                    <Chip
                      icon={getStatusIcon(donation.paymentStatus)}
                      label={donation.paymentStatus}
                      color={getStatusColor(donation.paymentStatus)}
                      size="small"
                      sx={{
                        textTransform: "capitalize",
                        fontWeight: 600,
                        px: 0.5,
                      }}
                    />
                  </Stack>

                  {/* DONATION AMOUNT */}

                  <Box
                    sx={{
                      bgcolor: "#FEFCE8",
                      borderRadius: 3,
                      p: 2.5,
                      mb: 2.5,
                    }}
                  >
                    <Typography
                      sx={{
                        color: "#78716C",
                        fontSize: "0.8rem",
                        mb: 0.5,
                      }}
                    >
                      Donation Amount
                    </Typography>

                    <Stack
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 0.5,
                      }}
                    >
                      <IndianRupee size={23} color="#CA8A04" />

                      <Typography
                        variant="h4"
                        sx={{
                          color: "#202B3C",
                          fontWeight: 800,
                        }}
                      >
                        {Number(donation.amount).toLocaleString("en-IN")}
                      </Typography>
                    </Stack>
                  </Box>

                  {/* DONATION DETAILS */}

                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, 1fr)",
                      },
                      gap: 2,
                    }}
                  >
                    <Stack
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 1.5,
                      }}
                    >
                      <CalendarDays
                        size={19}
                        color="#CA8A04"
                      />

                      <Box>
                        <Typography
                          sx={{
                            color: "text.secondary",
                            fontSize: "0.75rem",
                          }}
                        >
                          Donation Date
                        </Typography>

                        <Typography
                          sx={{
                            color: "#202B3C",
                            fontWeight: 600,
                            fontSize: "0.875rem",
                          }}
                        >
                          {formatDate(donation.$createdAt)}
                        </Typography>
                      </Box>
                    </Stack>

                    <Stack
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 1.5,
                      }}
                    >
                      <Clock3
                        size={19}
                        color="#CA8A04"
                      />

                      <Box>
                        <Typography
                          sx={{
                            color: "text.secondary",
                            fontSize: "0.75rem",
                          }}
                        >
                          Frequency
                        </Typography>

                        <Typography
                          sx={{
                            color: "#202B3C",
                            fontWeight: 600,
                            fontSize: "0.875rem",
                            textTransform: "capitalize",
                          }}
                        >
                          {donation.frequency}
                        </Typography>
                      </Box>
                    </Stack>
                  </Box>

                  <Divider
                    sx={{
                      my: 2.5,
                      borderColor: "#E5E7EB",
                    }}
                  />

                  {/* DONATION REFERENCE */}

                  <Stack
                    sx={{
                      display: "flex",
                      flexDirection: {
                        xs: "column",
                        sm: "row",
                      },
                      justifyContent: "space-between",
                      alignItems: {
                        xs: "flex-start",
                        sm: "center",
                      },
                      gap: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        color: "text.secondary",
                        fontSize: "0.75rem",
                      }}
                    >
                      Donation Reference
                    </Typography>

                    <Typography
                      sx={{
                        color: "#202B3C",
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        fontFamily: "monospace",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {donation.$id}
                    </Typography>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        )}
    </Container>
  );
};

export default MyDonations;
