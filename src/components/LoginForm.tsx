// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";

// import { Box, Button } from "@mui/material";

// import type { LoginPayload } from "../types/interface/login.interface";

// import DynamicInput from "./common/DynamicInput";
// import { loginSchema } from "../services/validation/loginSchema";
// import { LoginInputData } from "../services/json/login.json";
// import { toast } from "sonner";
// import { loginUserFns } from "../services/helper/api-functions/auth.function";
// import { useNavigate } from "react-router-dom";
// import Cookies from "js-cookie";
// import { useAppDispatch } from "../hooks/useRedux";

// const LoginForm = () => {
//   const navigate = useNavigate();
//   const dispatch = useAppDispatch()

//   const {
//     register,
//     reset,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<LoginPayload>({
//     resolver: yupResolver(loginSchema),
//     // defaultValues: {
//     //   email: "",
//     //   password: "",
//     // },
//   });

//   const onSubmit = async (data: LoginPayload) => {
//     console.log("Login Data:", data);

//     const response = await loginUserFns(data);
//     console.log("response from login page:", response);
//     if (response?.success) {
//       Cookies.set("token", "true", {
//         expires: 1,
//         secure: true,
//         sameSite: "strict",
//       });
//       Cookies.set("role", response?.data?.role, {
//         expires: 1,
//         secure: true,
//         sameSite: "strict",
//       });
//       Cookies.set("userDetails", JSON.stringify(response?.data), {
//         expires: 1,
//         secure: true,
//         sameSite: "strict",
//       });
//       toast.success(response?.message);
//       reset()
//     } else {
//       toast.error(response?.message);
//     }
//     // Later we will connect Appwrite here.
//     // toast.success("Registered Successfully!");
//     // reset();

//     if (response?.data?.role === "admin") {
//       navigate("/admin/dashboard");
//     }
//   };

//   return (
//     <Box
//       component="form"
//       onSubmit={handleSubmit(onSubmit)}
//       sx={{
//         display: "flex",
//         flexDirection: "column",
//         gap: 2,
//         width: "100%",
//         maxWidth: "420px",
//         mx: "auto",
//         pt: 2,
//       }}
//     >
//       {LoginInputData.map((input) => (
//         <DynamicInput
//           key={input.name}
//           label={input.label}
//           type={input.type}
//           placeholder={input.placeholder}
//           register={register(input.name)}
//           error={!!errors[input.name]}
//           helperText={errors[input.name]?.message}
//         />
//       ))}

//       <Button variant="contained" type="submit" fullWidth>
//         Login
//       </Button>
//     </Box>
//   );
// };

// export default LoginForm;




import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { Box, Button, CircularProgress, Typography } from "@mui/material";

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
  const { isLoading, isError } = useAppSelector((state) => state.auth);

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

     const role = response.data?.role;

      if (role === "admin") {
        navigate("/admin/dashboard");
      } else if (role === "program_coordinator") {
        navigate("/admin/dashboard");
      } else if (role === "volunteer") {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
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

      {isError && (
        <Typography color="error" variant="body2">
          {isError}
        </Typography>
      )}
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
