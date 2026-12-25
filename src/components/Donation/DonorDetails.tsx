
// import {
//   Box,
//   Button,
//   Checkbox,
//   FormControlLabel,
//   Typography,
// } from "@mui/material";

// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";



// import type { DonorDetailsData } from "../../types/interface/donation.Interface";
// import { donorDetailsSchema } from "../../services/validation/donation.validation";
// import DynamicInput from "../common/DynamicInput";

// interface Props {
//   initialData: DonorDetailsData | null;
//   onContinue: (data: DonorDetailsData) => void;
//   onBack: () => void;
// }

// const DonorDetails = ({
//   initialData,
//   onContinue,
//   onBack,
// }: Props) => {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<DonorDetailsData>({
//     resolver: yupResolver(donorDetailsSchema),
//     defaultValues: initialData ?? {
//       name: "",
//       email: "",
//       mobile: "",
//       city: "",
//       state: "",
//       pincode: "",
//       country: "India",
//       pan: "",
//       isAnonymous: false,
//     },
//   });

//   // All text input fields
//   const donorFields = [
//     {
//       name: "name",
//       label: "Full Name",
//       type: "text",
//       placeholder: "Enter your full name",
//     },
//     {
//       name: "email",
//       label: "Email Address",
//       type: "email",
//       placeholder: "Enter your email address",
//     },
//     {
//       name: "mobile",
//       label: "Mobile Number",
//       type: "tel",
//       placeholder: "Enter your 10-digit mobile number",
//     },
//     {
//       name: "city",
//       label: "City",
//       type: "text",
//       placeholder: "Enter your city",
//     },
//     {
//       name: "state",
//       label: "State",
//       type: "text",
//       placeholder: "Enter your state",
//     },
//     {
//       name: "pincode",
//       label: "PIN Code",
//       type: "text",
//       placeholder: "Enter your 6-digit PIN code",
//     },
//     {
//       name: "country",
//       label: "Country",
//       type: "text",
//       placeholder: "Enter your country",
//     },
//     {
//       name: "pan",
//       label: "PAN Number (Optional)",
//       type: "text",
//       placeholder: "ABCDE1234F",
//     },
//   ] as const;

//   return (
//     <Box
//       component="form"
//       onSubmit={handleSubmit(onContinue)}
//       sx={{ width: "100%" }}
//     >
//       <Typography
//        sx={{  mb: 1}} variant="h5"
       
//         color="text.primary"
      
//       >
//         Your Details
//       </Typography>

//       <Typography color="text.secondary" sx={{mb:3}} >
//         Please provide your details to continue with your donation.
//       </Typography>

//       <Box
//         sx={{
//           display: "grid",
//           gridTemplateColumns: {
//             xs: "1fr",
//             sm: "1fr 1fr",
//           },
//           gap: 2,
//         }}
//       >
//         {donorFields.map((field) => (
//           <DynamicInput
//             key={field.name}
//             label={field.label}
//             type={field.type}
//             placeholder={field.placeholder}
//             register={register(field.name)}
//             error={!!errors[field.name]}
//             helperText={errors[field.name]?.message}
//           />
//         ))}
//       </Box>

//       <FormControlLabel
//         sx={{ mt: 2 }}
//         control={
//           <Checkbox
//             {...register("isAnonymous")}
//             color="warning"
//           />
//         }
//         label="Make my donation anonymous"
//       />

//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "space-between",
//           gap: 2,
//           mt: 4,
//         }}
//       >
//         <Button
//           type="button"
//           variant="outlined"
//           color="inherit"
//           onClick={onBack}
//         >
//           Back
//         </Button>

//         <Button
//           type="submit"
//           variant="contained"
//           sx={{
//             bgcolor: "#FACC15",
//             color: "#171717",
//             fontWeight: 700,
//             "&:hover": {
//               bgcolor: "#EAB308",
//             },
//           }}
//         >
//           Continue
//         </Button>
//       </Box>
//     </Box>
//   );
// };

// export default DonorDetails;




import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Typography,
} from "@mui/material";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import type { DonorDetailsData } from "../../types/interface/donation.Interface";
import { donorDetailsSchema } from "../../services/validation/donation.validation";
import DynamicInput from "../common/DynamicInput";
import { useAppSelector } from "../../hooks/useRedux";

interface Props {
  initialData: DonorDetailsData | null;
  onContinue: (data: DonorDetailsData) => void;
  onBack: () => void;
}

const DonorDetails = ({
  initialData,
  onContinue,
  onBack,
}: Props) => {
  const { user } = useAppSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DonorDetailsData>({
    resolver: yupResolver(donorDetailsSchema),
    defaultValues: initialData ?? {
      name: "",
      email: "",
      mobile: "",
      city: "",
      state: "",
      pincode: "",
      country: "India",
      pan: "",
      isAnonymous: false,
    },
  });

  // Automatically populate registered user's details
  useEffect(() => {
    if (user) {
      reset({
        name: initialData?.name || user.name || "",
        email: initialData?.email || user.email || "",
        mobile: initialData?.mobile || user.phone || "",
        city: initialData?.city || "",
        state: initialData?.state || "",
        pincode: initialData?.pincode || "",
        country: initialData?.country || "India",
        pan: initialData?.pan || "",
        isAnonymous: initialData?.isAnonymous ?? false,
      });
    }
  }, [user, initialData, reset]);

  // All text input fields
  const donorFields = [
    {
      name: "name",
      label: "Full Name",
      type: "text",
      placeholder: "Enter your full name",
    },
    {
      name: "email",
      label: "Email Address",
      type: "email",
      placeholder: "Enter your email address",
    },
    {
      name: "mobile",
      label: "Mobile Number",
      type: "tel",
      placeholder: "Enter your 10-digit mobile number",
    },
    {
      name: "city",
      label: "City",
      type: "text",
      placeholder: "Enter your city",
    },
    {
      name: "state",
      label: "State",
      type: "text",
      placeholder: "Enter your state",
    },
    {
      name: "pincode",
      label: "PIN Code",
      type: "text",
      placeholder: "Enter your 6-digit PIN code",
    },
    {
      name: "country",
      label: "Country",
      type: "text",
      placeholder: "Enter your country",
    },
    {
      name: "pan",
      label: "PAN Number (Optional)",
      type: "text",
      placeholder: "ABCDE1234F",
    },
  ] as const;

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onContinue)}
      sx={{ width: "100%" }}
    >
      <Typography sx={{ mb: 1 }} variant="h5" color="text.primary">
        Your Details
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Please provide your details to continue with your donation.
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
          },
          gap: 2,
        }}
      >
        {donorFields.map((field) => (
          <DynamicInput
            key={field.name}
            label={field.label}
            type={field.type}
            placeholder={field.placeholder}
            register={register(field.name)}
            error={!!errors[field.name]}
            helperText={errors[field.name]?.message}
          />
        ))}
      </Box>

      <FormControlLabel
        sx={{ mt: 2 }}
        control={
          <Checkbox
            {...register("isAnonymous")}
            color="warning"
          />
        }
        label="Make my donation anonymous"
      />

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: 2,
          mt: 4,
        }}
      >
        <Button
          type="button"
          variant="outlined"
          color="inherit"
          onClick={onBack}
        >
          Back
        </Button>

        <Button
          type="submit"
          variant="contained"
          sx={{
            bgcolor: "#FACC15",
            color: "#171717",
            fontWeight: 700,
            "&:hover": {
              bgcolor: "#EAB308",
            },
          }}
        >
          Continue
        </Button>
      </Box>
    </Box>
  );
};

export default DonorDetails;
