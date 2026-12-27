import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { Box, Button, CircularProgress} from "@mui/material";

import type { LoginPayload } from "../types/interface/login.interface";

import DynamicInput from "./common/DynamicInput";
import { loginSchema } from "../services/validation/loginSchema";
import { LoginInputData } from "../services/json/login.json";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import { loginUserThunk } from "../store/slice/auth.slice";

const LoginForm = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isLoading } = useAppSelector((state) => state.auth);

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginPayload>({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data: LoginPayload) => {
    try {
      const response = await dispatch(loginUserThunk(data)).unwrap();

      console.log("Login Response:", response);

      if (response.success) {
        toast.success(response.message);
        reset();

        //  const role = response.data?.role;

        // if (role === "admin") {
        //   navigate("/admin/dashboard");
        // } else if (role === "program_coordinator") {
        //   navigate("/admin/dashboard");
        // } else if (role === "volunteer") {
        //   navigate("/admin/dashboard");
        // } else {
        //   navigate("/");
        // }

        const role = response.data?.role;

        if (
          role === "admin" ||
          role === "program_coordinator" ||
          role === "volunteer"
        ) {
          navigate("/admin/dashboard");
        }
      }
    } catch (error: any) {
      console.log("Login Error:", error);

      toast.error(typeof error === "string" ? error : "Login Failed");
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        width: "100%",
        maxWidth: "420px",
        mx: "auto",
        pt: 2,
      }}
    >
      {LoginInputData.map((input) => (
        <DynamicInput
          key={input.name}
          label={input.label}
          type={input.type}
          placeholder={input.placeholder}
          register={register(input.name)}
          error={!!errors[input.name]}
          helperText={errors[input.name]?.message}
        />
      ))}

      {/* {isError && (
        <Typography color="error" variant="body2">
          {isError}
        </Typography>
      )} */}
      {/* <Button variant="contained" type="submit" fullWidth
         disabled={isLoading}>
        {isLoading ? <CircularProgress /> : "Login"}
      </Button> */}
      <Button
        variant="contained"
        type="submit"
        fullWidth
        disabled={isLoading}
        sx={{
          backgroundColor: "primary.main",
          color: "primary.contrastText",

          "&:hover": {
            backgroundColor: "primary.dark",
          },

          "&.Mui-disabled": {
            backgroundColor: "primary.main",
            color: "primary.contrastText",
            opacity: 0.8,
          },
        }}
      >
        {isLoading ? (
          <CircularProgress size={22} sx={{ color: "inherit" }} />
        ) : (
          "Login"
        )}
      </Button>
    </Box>
  );
};

export default LoginForm;
