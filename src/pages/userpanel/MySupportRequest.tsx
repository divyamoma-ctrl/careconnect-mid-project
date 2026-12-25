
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
  Typography,
} from "@mui/material";

import {
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock,
  FileText,
  Info,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

import { toast } from "sonner";

import type { SupportRequest } from "../../types/interface/supportRequest.interface";
import type { SupportRequestActivity } from "../../types/interface/supportRequestActivity.interface";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  getUserSupportRequestsThunk,
  getSupportRequestActivitiesThunk,
  setSupportRequestPage,
} from "../../store/slice/supportRequestCrud.slice";

import { getSupportDocumentView } from "../../services/helper/api-functions/supportRequest.function";
  import { useNavigate } from "react-router-dom";

// --------------------------------------------------
// TRACKING STEPS
// --------------------------------------------------

const trackingSteps = [
  {
    status: "submitted",
    label: "Request Submitted",
    description: "Your support request has been received.",
  },
  {
    status: "under_review",
    label: "Under Review",
    description: "Our team is reviewing your request.",
  },
  {
    status: "approved",
    label: "Support Approved",
    description: "Your request has been approved.",
  },
  {
    status: "assigned",
    label: "Coordinator Assigned",
    description: "A support coordinator has been assigned.",
  },
  {
    status: "in_progress",
    label: "Support in Progress",
    description: "The support process is underway.",
  },
  {
    status: "resolved",
    label: "Request Resolved",
    description: "The support process has been completed.",
  },
];

// --------------------------------------------------
// STATUS HELPERS
// --------------------------------------------------

const getStatusLabel = (status: SupportRequest["status"]) => {
  const labels: Record<SupportRequest["status"], string> = {
    submitted: "Submitted",
    under_review: "Under Review",
    information_required: "Information Required",
    approved: "Approved",
    assigned: "Assigned",
    in_progress: "In Progress",
    on_hold: "On Hold",
    resolved: "Resolved",
    closed: "Closed",
    rejected: "Rejected",
    reopened: "Reopened",
  };

  return labels[status];
};

const getStatusColor = (status: SupportRequest["status"]) => {
  switch (status) {
    case "resolved":
    case "closed":
      return "success";

    case "approved":
    case "assigned":
    case "in_progress":
      return "info";

    case "information_required":
    case "on_hold":
      return "warning";

    case "rejected":
      return "error";

    default:
      return "default";
  }
};

// --------------------------------------------------
// CURRENT TRACKING STEP
// --------------------------------------------------

const getCurrentStep = (status: SupportRequest["status"]) => {
  switch (status) {
    case "submitted":
      return 0;

    case "under_review":
    case "information_required":
    case "reopened":
    case "on_hold":
    case "rejected":
      return 1;

    case "approved":
      return 2;

    case "assigned":
      return 3;

    case "in_progress":
      return 4;

    case "resolved":
    case "closed":
      return 5;

    default:
      return 0;
  }
};

// --------------------------------------------------
// SPECIAL STATUS MESSAGE
// --------------------------------------------------

const getSpecialStatusMessage = (status: SupportRequest["status"]) => {
  switch (status) {
    case "information_required":
      return {
        title: "Additional Information Required",
        message:
          "Our team needs some additional information to continue processing your request.",
        color: "warning",
      };

    case "on_hold":
      return {
        title: "Request Temporarily On Hold",
        message:
          "Your request is temporarily on hold. Please check the latest update from our team.",
        color: "warning",
      };

    case "rejected":
      return {
        title: "Request Not Approved",
        message:
          "Your request could not be approved. Please read the explanation provided by our team.",
        color: "error",
      };

    case "reopened":
      return {
        title: "Request Reopened",
        message: "Your request has been reopened for further review.",
        color: "info",
      };

    default:
      return null;
  }
};

// --------------------------------------------------
// DATE FORMATTERS
// --------------------------------------------------

const formatDate = (date?: string) => {
  if (!date) return "Not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatDateTime = (date?: string) => {
  if (!date) return "Date not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date not available";
  }

  return parsedDate.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// --------------------------------------------------
// TRACKING TIMELINE
// --------------------------------------------------

interface TrackingTimelineProps {
  status: SupportRequest["status"];
}

const TrackingTimeline = ({ status }: TrackingTimelineProps) => {
  const currentStep = getCurrentStep(status);

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 700 }}>
        Request Tracking
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {trackingSteps.map((step, index) => {
          const completed = index < currentStep;
          const active = index === currentStep;

          return (
            <Box
              key={step.status}
              sx={{
                display: "flex",
                gap: 2,
                minHeight: index === trackingSteps.length - 1 ? 55 : 78,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: 28,
                  flexShrink: 0,
                }}
              >
                {completed ? (
                  <CheckCircle2 size={23} color="#15803D" />
                ) : active ? (
                  <Clock size={23} color="#2563EB" />
                ) : (
                  <Circle size={23} color="#9CA3AF" />
                )}

                {index !== trackingSteps.length - 1 && (
                  <Box
                    sx={{
                      width: "2px",
                      flex: 1,
                      minHeight: 35,
                      bgcolor: completed ? "success.main" : "divider",
                      my: 0.5,
                    }}
                  />
                )}
              </Box>

              <Box sx={{ pb: 2, flex: 1 }}>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: active || completed ? 700 : 500,
                    color: active
                      ? "info.main"
                      : completed
                        ? "success.main"
                        : "text.secondary",
                  }}
                >
                  {step.label}
                  {active && " (Current)"}
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  {step.description}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>

      {status === "closed" && (
        <Chip
          label="This request has been closed."
          color="success"
          size="small"
          sx={{ mt: 1 }}
        />
      )}
    </Box>
  );
};

// --------------------------------------------------
// ACTIVITY HISTORY
// --------------------------------------------------

interface ActivityHistoryProps {
  activities: SupportRequestActivity[];
  isLoading: boolean;
}

const ActivityHistory = ({ activities, isLoading }: ActivityHistoryProps) => {
  return (
    <Box sx={{ mt: 3 }}>
      <Divider sx={{ mb: 2 }} />

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          mb: 2,
        }}
      >
        <MessageCircle size={20} color="#2563EB" />

        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          Request Updates
        </Typography>
      </Box>

      {isLoading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            py: 2,
          }}
        >
          <CircularProgress size={24} color="warning" />
        </Box>
      ) : activities.length === 0 ? (
        <Box
          sx={{
            p: 2,
            bgcolor: "background.default",
            borderRadius: 2,
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <Typography variant="body2" color="text.secondary">
            No additional updates yet. Our team will share updates here as your
            request progresses.
          </Typography>
        </Box>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {activities.map((activity) => (
            <Box
              key={activity.$id}
              sx={{
                display: "flex",
                gap: 1.5,
                p: 2,
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
                bgcolor: "background.paper",
              }}
            >
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  bgcolor: "info.light",
                  color: "info.dark",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <CheckCircle2 size={18} />
              </Box>

              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  {getStatusLabel(activity.status)}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mt: 0.5,
                    whiteSpace: "pre-wrap",
                    overflowWrap: "anywhere",
                  }}
                >
                  {activity.message}
                </Typography>

                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{
                    display: "block",
                    mt: 1,
                  }}
                >
                  {formatDateTime(activity.$createdAt)}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

const MySupportRequest = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { user } = useAppSelector((state) => state.auth);

  const {
    userSupportRequests,
    isLoading,
    isError,
    errorMessage,
    page,
    limit,
    supportRequestActivities,
    isActivitiesLoading,
    activitiesError,
  } = useAppSelector((state) => state.supportRequest);


  // FETCH USER REQUESTS
  useEffect(() => {
    if (user?.$id) {
      dispatch(
        getUserSupportRequestsThunk({
          userId: user.$id,
          page,
          limit,
        }),
      );
    }
  }, [dispatch, user?.$id, page, limit]);

  console.log(
    "CREATED AT VALUES:",
    userSupportRequests.map((request) => request.$createdAt),
  );

  // FETCH ACTIVITIES FOR EACH REQUEST
  useEffect(() => {
    userSupportRequests.forEach((request) => {
      dispatch(getSupportRequestActivitiesThunk(request.$id));
    });
  }, [dispatch, userSupportRequests]);

  // REQUEST ERRORS
  useEffect(() => {
    if (isError && errorMessage) {
      toast.error(errorMessage);
    }
  }, [isError, errorMessage]);

  // ACTIVITY ERRORS
  useEffect(() => {
    if (activitiesError) {
      toast.error(activitiesError);
    }
  }, [activitiesError]);

  // PREVIOUS PAGE
  const handlePreviousPage = () => {
    if (page > 1) {
      dispatch(setSupportRequestPage(page - 1));
    }
  };

  // NEXT PAGE
  const handleNextPage = () => {
    if (userSupportRequests.length === limit) {
      dispatch(setSupportRequestPage(page + 1));
    }
  };

  // --------------------------------------------------
  // LOADING
  // --------------------------------------------------

  if (isLoading && userSupportRequests.length === 0) {
    return (
      <Box
        sx={{
          minHeight: "50vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress color="warning" />
      </Box>
    );
  }

  // --------------------------------------------------
  // EMPTY STATE
  // --------------------------------------------------

  if (userSupportRequests.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 5 }}>
        <Card
          elevation={0}
          sx={{
            textAlign: "center",
            p: { xs: 3, md: 5 },
            bgcolor: "background.paper",
          }}
        >
          <ShieldCheck size={48} color="#CA8A04" />

          <Typography variant="h5" sx={{ mt: 2, fontWeight: 700 }}>
            No Support Requests Yet
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Your submitted support requests will appear here. You can track
            their progress and read updates from our support team.
          </Typography>
        </Card>
      </Container>
    );
  }

  // --------------------------------------------------
  // REQUEST CARDS
  // --------------------------------------------------

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 2, md: 4 } }}>
      {/* <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 800 }}>
          My Support Requests
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Track your requests and stay updated on the support provided by
          CareConnect.
        </Typography>
      </Box> */}

      <Box
  sx={{
    mb: 3,
    display: "flex",
    flexDirection: { xs: "column", sm: "row" },
    alignItems: { xs: "flex-start", sm: "center" },
    justifyContent: "space-between",
    gap: 2,
  }}
>
  <Box>
    <Typography variant="h5" sx={{ fontWeight: 800 }}>
      My Support Requests
    </Typography>

    <Typography>
      Track your requests and stay updated on their progress.
    </Typography>
  </Box>

  <Button
    variant="contained"
    onClick={() => navigate("/support-request")}
    startIcon={<ShieldCheck size={18} />}
    sx={{
      bgcolor: "#FACC15",
      color: "#171717",
      fontWeight: 700,
      textTransform: "none",
      whiteSpace: "nowrap",
      "&:hover": {
        bgcolor: "#EAB308",
      },
    }}
  >
    Create New Support Request
  </Button>
</Box>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {userSupportRequests.map((request) => {
          const specialMessage = getSpecialStatusMessage(request.status);

          const requestActivities = supportRequestActivities[request.$id] || [];

          return (
            <Card
              key={request.$id}
              elevation={0}
              sx={{
                overflow: "hidden",
                bgcolor: "background.paper",
                transition: "box-shadow 0.2s ease",
                "&:hover": {
                  boxShadow: 3,
                },
              }}
            >
              <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                {/* REQUEST HEADER */}

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    justifyContent: "space-between",
                    alignItems: { xs: "flex-start", sm: "center" },
                    gap: 1.5,
                  }}
                >
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {request.subject}
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                      Request ID: {request.$id}
                    </Typography>
                  </Box>

                  <Chip
                    label={getStatusLabel(request.status)}
                    color={getStatusColor(request.status)}
                    size="small"
                    sx={{ fontWeight: 700 }}
                  />
                </Box>

                <Divider sx={{ my: 2 }} />

                {/* REQUEST INFORMATION */}

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    flexWrap: "wrap",
                    gap: 2,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <CalendarDays size={17} color="#6B7280" />

                    <Typography variant="body2" color="text.secondary">
                      Submitted: {formatDate(request.$createdAt)}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <MapPin size={17} color="#6B7280" />

                    <Typography variant="body2" color="text.secondary">
                      {request.location || "Location not provided"}
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                {/* TRACKING */}

                <TrackingTimeline status={request.status} />

                {/* SPECIAL STATUS MESSAGE */}

                {specialMessage && (
                  <Box
                    sx={{
                      mt: 2,
                      p: 2,
                      borderRadius: 2,
                      bgcolor:
                        specialMessage.color === "warning"
                          ? "warning.light"
                          : specialMessage.color === "error"
                            ? "error.light"
                            : "info.light",
                      border: "1px solid",
                      borderColor:
                        specialMessage.color === "warning"
                          ? "warning.main"
                          : specialMessage.color === "error"
                            ? "error.main"
                            : "info.main",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <Info size={19} />

                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        {specialMessage.title}
                      </Typography>
                    </Box>

                    <Typography variant="body2" sx={{ mt: 1 }}>
                      {specialMessage.message}
                    </Typography>
                  </Box>
                )}

                {/* LATEST ADMIN UPDATE */}

                {request.publicUpdate && (
                  <Box
                    sx={{
                      mt: 3,
                      p: 2,
                      borderRadius: 2,
                      bgcolor: "info.light",
                      border: "1px solid",
                      borderColor: "info.main",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 1,
                      }}
                    >
                      <MessageCircle size={19} color="#2563EB" />

                      <Typography
                        variant="subtitle2"
                        sx={{
                          fontWeight: 700,
                          color: "info.dark",
                        }}
                      >
                        Latest Update from CareConnect
                      </Typography>
                    </Box>

                    <Typography variant="body2">
                      {request.publicUpdate}
                    </Typography>

                    {/* <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{
                        display: "block",
                        mt: 1,
                      }}
                    >
                      Last updated: {formatDateTime(request.$updatedAt)}
                    </Typography> */}

                    {/* <Typography
  variant="body2"
  sx={{ fontWeight: 500, color: "#202B3C" }}
>
  Submitted: {request.$createdAt || "Date missing"}
</Typography> */}

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <CalendarDays size={17} color="#6B7280" />

                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 500,
                          color: "#202B3C",
                        }}
                      >
                        Submitted:{" "}
                        {new Date(request.$createdAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                            timeZone: "Asia/Kolkata",
                          },
                        )}
                      </Typography>
                    </Box>
                  </Box>
                )}

                {/* ACTIVITY HISTORY */}

                <ActivityHistory
                  activities={requestActivities}
                  isLoading={
                    isActivitiesLoading &&
                    !supportRequestActivities[request.$id]
                  }
                />

                {/* REQUEST DETAILS */}

                <Divider sx={{ my: 2 }} />

                <Typography
                  variant="subtitle1"
                  sx={{ mb: 1.5, fontWeight: 700 }}
                >
                  Request Details
                </Typography>

                <Box
                  sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
                >
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Support Category
                    </Typography>

                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {request.category}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Support For
                    </Typography>

                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {request.supportType === "women"
                        ? "Women Support"
                        : "Child Support"}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Request Made For
                    </Typography>

                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {request.requestFor === "self"
                        ? "Myself"
                        : "Someone Else"}
                    </Typography>
                  </Box>

                  {request.requestFor === "other" && (
                    <>
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Beneficiary Name
                        </Typography>

                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {request.beneficiaryName || "Not provided"}
                        </Typography>
                      </Box>

                      {request.relationship && (
                        <Box>
                          <Typography variant="caption" color="text.secondary">
                            Relationship
                          </Typography>

                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {request.relationship}
                          </Typography>
                        </Box>
                      )}
                    </>
                  )}

                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Description
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        whiteSpace: "pre-wrap",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {request.message}
                    </Typography>
                  </Box>

                  {/* SUBMITTED DOCUMENTS */}

                  {request.attachments?.length > 0 && (
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Submitted Documents
                      </Typography>

                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 1,
                          mt: 1,
                        }}
                      >
                        {request.attachments.map((attachment) => (
                          <Box
                            key={attachment.fileId}
                            sx={{
                              display: "flex",
                              flexDirection: {
                                xs: "column",
                                sm: "row",
                              },
                              alignItems: {
                                xs: "stretch",
                                sm: "center",
                              },
                              justifyContent: "space-between",
                              gap: 2,
                              p: 1.5,
                              border: "1px solid",
                              borderColor: "divider",
                              borderRadius: 2,
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                                minWidth: 0,
                              }}
                            >
                              <FileText size={20} />

                              <Box sx={{ minWidth: 0 }}>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    fontWeight: 600,
                                    overflowWrap: "anywhere",
                                  }}
                                >
                                  {attachment.fileName}
                                </Typography>

                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                >
                                  {(attachment.size / 1024).toFixed(1)} KB
                                </Typography>
                              </Box>
                            </Box>

                            <Button
                              size="small"
                              variant="outlined"
                              color="primary"
                              onClick={() => {
                                const documentUrl = getSupportDocumentView(
                                  attachment.fileId,
                                );

                                window.open(
                                  documentUrl,
                                  "_blank",
                                  "noopener,noreferrer",
                                );
                              }}
                              sx={{ flexShrink: 0 }}
                            >
                              Open
                            </Button>
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  )}
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </Box>

      {/* PAGINATION */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 2,
          mt: 3,
        }}
      >
        <Button
          variant="outlined"
          color="primary"
          disabled={page <= 1 || isLoading}
          onClick={handlePreviousPage}
        >
          Previous
        </Button>

        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          Page {page}
        </Typography>

        <Button
          variant="contained"
          color="primary"
          disabled={userSupportRequests.length < limit || isLoading}
          onClick={handleNextPage}
        >
          Next
        </Button>
      </Box>
    </Container>
  );
};

export default MySupportRequest;
