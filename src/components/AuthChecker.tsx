
// Here created a separate AuthChecker component to check the user's existing authentication session when the application loads.
// When a user refreshes the browser, the Redux state gets initialized again, so isAuthenticate becomes false initially. But the Appwrite session may still be active.
// So, dispatching checkAuthThunk() inside useEffect(), It calls Appwrite's account.get() to check whether the user is already logged in. If the session exists, I update the Redux authentication state.

// import { createAsyncThunk } from "@reduxjs/toolkit";
// import { account, tabledb } from "../lib/AppwriteClient";
// import { toPlainUser } from "../services/helper/api-functions/auth.function";

import { useEffect } from "react";
import { useAppDispatch } from "../hooks/useRedux";
import { checkAuthThunk } from "../store/slice/auth.slice";

const AuthChecker = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(checkAuthThunk());
  }, [dispatch]);
  return null;
};

export default AuthChecker;



