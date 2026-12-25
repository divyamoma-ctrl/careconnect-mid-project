import { useEffect, useState } from "react";

import {
  Badge,
  Box,
  IconButton,
  Popover,
  Typography,
  Divider,
  Button,
  CircularProgress,
} from "@mui/material";

import {
  Bell,
  BellOff,
  //   CheckCheck,
  Check,
} from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  getUserNotificationsThunk,
  updateNotificationReadThunk,
  markAllNotificationsReadThunk,
} from "../../store/slice/notification.slice";

const NotificationBell = () => {
  const dispatch = useAppDispatch();

  const { user } = useAppSelector((state) => state.auth);
  const { notifications, isLoading } = useAppSelector(
    (state) => state.notification,
  );

  const userId = user?.$id;

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  // FETCH NOTIFICATIONS
  useEffect(() => {
    if (userId) {
      dispatch(getUserNotificationsThunk(userId));
    }
  }, [dispatch, userId]);

  // UNREAD COUNT
  const unreadCount = notifications.filter(
    (notification) => !notification.isRead,
  ).length;

  // OPEN POPOVER
  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  // CLOSE POPOVER
  const handleClose = () => {
    setAnchorEl(null);
  };

  // MARK AS READ
  const handleMarkAsRead = (notificationId: string) => {
    dispatch(updateNotificationReadThunk(notificationId));
  };

  // MARK ALL AS READ
  const handleMarkAllAsRead = () => {
    const unreadNotifications = notifications.filter(
      (notification) => !notification.isRead,
    );

    const notificationIds = unreadNotifications.map(
      (notification) => notification.$id,
    );

    if (notificationIds.length > 0) {
      dispatch(markAllNotificationsReadThunk(notificationIds));
    }
  };
  const open = Boolean(anchorEl);

  return (
    <>
       {/* <IconButton
        onClick={handleOpen}
        sx={{
          color: "#333333",
          bgcolor: "#FFF8DE",
          width: 40,
          height: 40,
          "&:hover": {
            bgcolor: "#FACC15",
          },
        }}
      >
          <Badge
         badgeContent={unreadCount}
          color="warning"
         max={99}
         >
           <Bell size={20} strokeWidth={1.8} />
         </Badge> 

        {unreadCount > 0 && (
          <Button
            size="small"
            onClick={handleMarkAllAsRead}
            sx={{
              textTransform: "none",
              fontSize: 11,
              color: "#927000",
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            Mark all as read
          </Button>
        )}
      </IconButton>  */}

      <IconButton
  onClick={handleOpen}
  sx={{
    color: "#333333",
    bgcolor: "#FFF8DE",
    width: 40,
    height: 40,
    "&:hover": {
      bgcolor: "#FACC15",
    },
  }}
>
  <Badge
    badgeContent={unreadCount}
    color="warning"
    max={99}
    invisible={unreadCount === 0}
  >
    <Bell size={20} strokeWidth={1.8} />
  </Badge>
</IconButton>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        slotProps={{
          paper: {
            sx: {
              width: { xs: 310, sm: 360 },
              maxHeight: 440,
              mt: 1.5,
              borderRadius: 3,
              boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
            },
          },
        }}
      >
        {/* HEADER */}
        <Box
          sx={{
            p: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Typography sx={{ fontWeight: 700, fontSize: 16 }}>
              Notifications
            </Typography>

            <Typography sx={{ fontSize: 11, color: "#888888" }}>
              You have {unreadCount} unread notifications
            </Typography>
          </Box>

          {/* <Badge badgeContent={unreadCount} color="warning" /> */}
          {unreadCount > 0 && (
  <Button
    size="small"
    onClick={handleMarkAllAsRead}
    sx={{
      textTransform: "none",
      fontSize: 11,
      color: "#927000",
      fontWeight: 600,
      whiteSpace: "nowrap",
    }}
  >
    Mark all as read
  </Button>
)}
        </Box>

        <Divider />

        {/* NOTIFICATION LIST */}
        <Box sx={{ maxHeight: 330, overflowY: "auto" }}>
          {isLoading ? (
            <Box
              sx={{
                p: 4,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <CircularProgress size={25} />
            </Box>
          ) : notifications.length === 0 ? (
            <Box
              sx={{
                p: 4,
                textAlign: "center",
              }}
            >
              <BellOff size={32} color="#BBBBBB" />

              <Typography sx={{ mt: 1, fontWeight: 600 }}>
                No notifications yet
              </Typography>

              <Typography sx={{ fontSize: 12, color: "#999999" }}>
                We'll notify you when something happens.
              </Typography>
            </Box>
          ) : (
            notifications.map((notification) => (
              <Box
                key={notification.$id}
                sx={{
                  p: 2,
                  bgcolor: notification.isRead ? "#FFFFFF" : "#FFFBEA",
                  borderBottom: "1px solid #F1F1F1",
                  display: "flex",
                  gap: 1.5,
                  alignItems: "flex-start",
                }}
              >
                <Box
                  sx={{
                    width: 34,
                    height: 34,
                    minWidth: 34,
                    borderRadius: "50%",
                    bgcolor: "#FEF3C7",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Bell size={16} color="#A16207" />
                </Box>

                <Box sx={{ flex: 1 }}>
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#252525",
                    }}
                  >
                    {notification.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 12,
                      color: "#666666",
                      mt: 0.5,
                      lineHeight: 1.5,
                    }}
                  >
                    {notification.message}
                  </Typography>

                  {!notification.isRead && (
                    <Button
                      size="small"
                      onClick={() => handleMarkAsRead(notification.$id)}
                      startIcon={<Check size={14} />}
                      sx={{
                        mt: 0.5,
                        p: 0,
                        textTransform: "none",
                        fontSize: 11,
                        color: "#927000",
                      }}
                    >
                      Mark as read
                    </Button>
                  )}
                </Box>

                {!notification.isRead && (
                  <Box
                    sx={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      bgcolor: "#FACC15",
                      mt: 0.7,
                    }}
                  />
                )}
              </Box>
            ))
          )}
        </Box>

        <Divider />

        {/* FOOTER */}
        <Box sx={{ p: 1.5, textAlign: "center" }}>
          <Button
            size="small"
            onClick={handleClose}
            sx={{
              textTransform: "none",
              color: "#777777",
            }}
          >
            Close
          </Button>
        </Box>
      </Popover>
    </>
  );
};

export default NotificationBell;
