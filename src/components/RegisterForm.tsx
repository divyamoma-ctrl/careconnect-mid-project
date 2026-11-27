import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { Box, Button, CircularProgress, Typography } from "@mui/material";

import type { SignupPayload } from "../types/interface/signup.interface";

import DynamicInput from "./common/DynamicInput";
import { signupSchema } from "../services/validation/signupSchema";
import { SignupInputData } from "../services/json/signup.json";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import { registerUserThunk } from "../store/slice/auth.slice";

const RegisterForm = () => {
  const dispatch = useAppDispatch();
  const { isLoading, isError } = useAppSelector((state) => state.auth);

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupPayload>({
    resolver: yupResolver(signupSchema),
    // defaultValues: {
    //   name: "",
    //   email: "",
    //   phone: "",
    //   password: "",
    //   confirmPassword: "",
    // },
  });

  const onSubmit = async (data: SignupPayload) => {
    console.log("Signup Data:", data);
    try {
      const response = await dispatch(registerUserThunk(data)).unwrap();

      console.log("Registration Response:", response);
      toast.success(response.message);
      reset();
    } catch (error: any) {
      console.log("Registration Error:", error);
      toast.error(typeof error === "string" ? error : "Registration Failed");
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
      {SignupInputData.map((input) => (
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
      {isError && (
        <Typography color="error" variant="body2">
          {isError}
        </Typography>
      )}
      {/* <Button variant="contained" type="submit" fullWidth
         disabled={isLoading}>
        {isLoading ? <CircularProgress /> : "Create Account"}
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
          "Register"
        )}
      </Button>
    </Box>
  );
};

export default RegisterForm;
