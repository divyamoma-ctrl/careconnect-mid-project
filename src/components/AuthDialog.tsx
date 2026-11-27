// import {
//   Button,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogTitle,
//   Typography,
// } from "@mui/material";
// // import { useContext } from "react";
// // import AuthContext from "../context/auth/AuthContext";

// import LoginForm from "./LoginForm";
// import RegisterForm from "./RegisterForm";

// import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
// import {
//   handleAuthModeChange,
//   handleCloseAuthDialog,
// } from "../store/slice/auth.slice";

// const AuthDialog = () => {
//   //   const authcontext = useContext(AuthContext);
//   //   if (!authcontext) {
//   //     throw new Error("Auth Context not Provided");
//   //   }

//   const dispatch = useAppDispatch();
//   const { authDialog, authMode } = useAppSelector((state) => state.auth);

//   return (
//     <Dialog
//       open={authDialog}
//       onClose={() => dispatch(handleCloseAuthDialog())}
//       aria-labelledby="alert-dialog-title"
//       aria-describedby="alert-dialog-description"
//       role="alertdialog"
//     >
//       <DialogTitle>
//         {authMode === "LOGIN"
//           ? "Login"
//           : authMode === "SIGNUP"
//             ? "Register"
//             : authMode === "VERIFY_EMAIL"
//               ? "Verify Email"
//               : authMode === "FORGOT_PASS"
//                 ? "Forgot Password"
//                 : "Reset Password"}
//       </DialogTitle>
//       <DialogContent>
//         <DialogContent>
//           <DialogContent>
//             {authMode === "LOGIN" ? (
//               <LoginForm />
//             ) : authMode === "SIGNUP" ? (
//               <RegisterForm />
//             ) : authMode === "VERIFY_EMAIL" ? (
//               <VerifyEmailForm />
//             ) : authMode === "FORGOT_PASS" ? (
//               <ForgotPassForm />
//             ) : authMode === "RESET_PASS" ? (
//               <ResetPassForm />
//             ) : null}
//           </DialogContent>
//         </DialogContent>
//       </DialogContent>
//       <DialogActions>
//         {authMode === "LOGIN" && (
//           <Typography>
//             Dont have an Account ?{" "}
//             <Button onClick={() => dispatch(handleAuthModeChange("SIGNUP"))}>
//               {" "}
//               Signup
//             </Button>
//           </Typography>
//         )}

//         {authMode === "SIGNUP" && (
//           <Typography>
//             Already have an Account ?{" "}
//             <Button onClick={() => dispatch(handleAuthModeChange("LOGIN"))}>
//               {" "}
//               Login
//             </Button>
//           </Typography>
//         )}
//       </DialogActions>
//     </Dialog>
//   );
// };

// export default AuthDialog;
