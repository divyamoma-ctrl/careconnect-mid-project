import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  Box,
} from "@mui/material";

import { X } from "lucide-react";

import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";

import { useAppDispatch, useAppSelector } from "../hooks/useRedux";

import {
  handleAuthModeChange,
  handleCloseAuthDialog,
} from "../store/slice/auth.slice";

const AuthDialog = () => {
  const dispatch = useAppDispatch();

  const { authDialog, authMode } = useAppSelector((state) => state.auth);

  // Close Dialog
  const handleClose = () => {
    dispatch(handleCloseAuthDialog());
  };

  // Switch between Login and Signup
  const handleAuthModeChangeClick = () => {
    dispatch(handleAuthModeChange(authMode === "LOGIN" ? "SIGNUP" : "LOGIN"));
  };

  return (
    <Dialog
      open={authDialog}
      onClose={handleClose}
      fullWidth
      maxWidth="xs"
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3,
            overflow: "visible",
          },
        },
      }}
    >
      {/* Close Button */}
      <IconButton
        onClick={handleClose}
        sx={{
          position: "absolute",
          right: 12,
          top: 12,
          color: "text.secondary",
        }}
      >
        <X size={20} />
      </IconButton>

      {/* Dialog Header */}
      <DialogTitle sx={{ textAlign: "center", pt: 4, pb: 1 }}>
        <Typography variant="h5" sx={{ fontFamily: "Fredoka" }}>
          {authMode === "LOGIN" ? "Welcome Back!" : "Join CareConnect"}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {authMode === "LOGIN"
            ? "Login to continue your journey."
            : "Create an account and make a difference."}
        </Typography>
      </DialogTitle>

      {/* Auth Forms */}
      <DialogContent sx={{ px: { xs: 2, sm: 4 }, pb: 3 }}>
        {authMode === "LOGIN" ? <LoginForm /> : <RegisterForm />}

        {/* Switch Auth Mode */}
        <Box sx={{ textAlign: "center", mt: 2 }}>
          <Typography variant="body2" color="text.secondary">
            {authMode === "LOGIN"
              ? "Don't have an account?"
              : "Already have an account?"}

            <Box
              component="span"
              onClick={handleAuthModeChangeClick}
              sx={{
                ml: 0.7,
                color: "#CA8A04",
                fontWeight: 700,
                cursor: "pointer",
                "&:hover": {
                  textDecoration: "underline",
                },
              }}
            >
              {authMode === "LOGIN" ? "Sign Up" : "Login"}
            </Box>
          </Typography>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default AuthDialog;
