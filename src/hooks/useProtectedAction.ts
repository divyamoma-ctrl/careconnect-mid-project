import {
  handleAuthModeChange,
  handleOpenAuthDialog,
} from "../store/slice/auth.slice";
import { useAppDispatch, useAppSelector } from "./useRedux";

const useProtectedAction = () => {
  const dispatch = useAppDispatch();

  const isAuthenticate = useAppSelector((state) => state.auth.isAuthenticate);

  const checkAuthentication = () => {
    if (!isAuthenticate) {
      dispatch(handleAuthModeChange("LOGIN"));
      dispatch(handleOpenAuthDialog());
      return false;
    }
    return true;
  };
  return checkAuthentication;
};

export default useProtectedAction;
