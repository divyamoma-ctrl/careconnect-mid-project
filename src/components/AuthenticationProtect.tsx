// import { Navigate, Outlet } from "react-router-dom";
// import { useAppSelector } from "../hooks/useRedux";

// const AuthenticationProtect = () => {
//   const { isAuthenticate } = useAppSelector((state) => state.auth);
//   return isAuthenticate ? <Outlet /> : <Navigate to="/" />;
// };

// export default AuthenticationProtect;



// AuthenticationProtect.tsx
import { Navigate, Outlet } from "react-router-dom";
import { CircularProgress, Box } from "@mui/material";
import { useAppSelector } from "../hooks/useRedux";

const AuthenticationProtect = () => {
  const { isAuthenticate, isAuthChecking } = useAppSelector((state) => state.auth);

  if (isAuthChecking) {
    return (
      <Box sx={{ display: "grid", placeItems: "center", minHeight: "100vh" }}>
        <CircularProgress />
      </Box>
    );
  }

  return isAuthenticate ? <Outlet /> : <Navigate to="/" replace />;
};
export default AuthenticationProtect;

// Must be logged person can access