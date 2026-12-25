

// import { useState } from "react";

// import {
//   Box,
//   Button,
//   Card,
//   CircularProgress,
//   MenuItem,
//   TextField,
//   Typography,
// } from "@mui/material";

// import { HandHeart } from "lucide-react";
// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { toast } from "sonner";

// import type { VolunteerApplicationFormData } from "../../types/interface/volunteerApplication.interface";

// import { volunteerApplicationSchema } from "../../services/validation/volunteerApplication.schema";

// import { VolunteerApplicationInputData } from "../../services/json/volunteerApplicationForm.json";

// import DynamicInput from "../common/DynamicInput";

// const VolunteerApplicationForm = () => {
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm<VolunteerApplicationFormData>({
//     resolver: yupResolver(volunteerApplicationSchema),
//     defaultValues: {
//       name: "",
//       email: "",
//       phone: "",
//       skills: "",
//       availability: "",
//       message: "",
//     },
//   });

//   // Common input styling
//   const fieldStyles = {
//     "& .MuiOutlinedInput-root": {
//       borderRadius: "8px",
//       backgroundColor: "#F9FAFB",
//       fontSize: "13px",

//       "& input": {
//         padding: "9px 12px",
//       },

//       "& fieldset": {
//         borderColor: "#E5E7EB",
//       },

//       "&:hover fieldset": {
//         borderColor: "#D97706",
//       },

//       "&.Mui-focused fieldset": {
//         borderColor: "#D97706",
//       },
//     },

//     "& .MuiInputLabel-root": {
//       fontSize: "13px",
//     },

//     "& .MuiInputLabel-root.Mui-focused": {
//       color: "#92400E",
//     },

//     "& .MuiFormHelperText-root": {
//       fontSize: "11px",
//       marginLeft: "2px",
//     },
//   };

//   // Handle form submission
//   const handleApplication = async (
//     data: VolunteerApplicationFormData
//   ) => {
//     try {
//       setIsSubmitting(true);

//       console.log("Volunteer Application:", data);

//       toast.success("Application submitted successfully!");

//       reset();
//     } catch (error) {
//       console.error("Application error:", error);
//       toast.error("Something went wrong. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <Card
//       sx={{
//         width: "100%",
//         maxWidth: 440,
//         mx: "auto",
//         borderRadius: 3,
//         overflow: "hidden",
//         border: "1px solid #FDE68A",
//         backgroundColor: "#FFFFFF",
//         boxShadow: "0 8px 28px rgba(41, 37, 36, 0.12)",
//       }}
//     >
//       {/* Form Header */}
//       <Box
//         sx={{
//           background: "linear-gradient(135deg, #292524, #44403C)",
//           color: "#FFFFFF",
//           px: 2.5,
//           py: 2,
//         }}
//       >
//         <Typography
//           variant="overline"
//           sx={{
//             color: "#FACC15",
//             fontWeight: 700,
//             letterSpacing: 1.3,
//             fontSize: 10,
//           }}
//         >
//           VOLUNTEER APPLICATION
//         </Typography>

//         <Typography
//           variant="h6"
//           sx={{
//             fontWeight: 800,
//             mt: 0.2,
//             color: "#FFFFFF",
//           }}
//         >
//           Join Our Team
//         </Typography>

//         <Typography
//           sx={{
//             mt: 0.5,
//             color: "#D6D3D1",
//             fontSize: 12,
//             lineHeight: 1.5,
//           }}
//         >
//           Your time and kindness can make a meaningful difference.
//           Fill in your details to get started.
//         </Typography>
//       </Box>

//       {/* Form Body */}
//       <Box
//         component="form"
//         onSubmit={handleSubmit(handleApplication)}
//         sx={{
//           p: 2.5,
//           display: "flex",
//           flexDirection: "column",
//           gap: 1.6,
//         }}
//       >
//         <Typography
//           variant="subtitle2"
//           sx={{
//             fontWeight: 700,
//             color: "#292524",
//           }}
//         >
//           Personal Information
//         </Typography>

//         {/* Name, Email and Phone */}
//         {VolunteerApplicationInputData.map((field) => (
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

//         {/* Skills */}
//         <DynamicInput
//           label="Skills"
//           type="text"
//           placeholder="e.g. Teaching, Communication, First Aid"
//           register={register("skills")}
//           error={!!errors.skills}
//           helperText={errors.skills?.message}
//           multiline
//           rows={2}
//         />

//         {/* Availability */}
//         <TextField
//           fullWidth
//           size="small"
//           select
//           label="Availability"
//           {...register("availability")}
//           error={!!errors.availability}
//           helperText={errors.availability?.message}
//           sx={fieldStyles}
//         >
//           <MenuItem value="" disabled>
//             Select your availability
//           </MenuItem>

//           <MenuItem value="Weekdays">Weekdays</MenuItem>
//           <MenuItem value="Weekends">Weekends</MenuItem>
//           <MenuItem value="Both">Both</MenuItem>
//           <MenuItem value="Flexible">Flexible</MenuItem>
//         </TextField>

//         {/* Message */}
//         <DynamicInput
//           label="Why do you want to volunteer?"
//           type="text"
//           placeholder="Tell us about your motivation..."
//           register={register("message")}
//           error={!!errors.message}
//           helperText={errors.message?.message}
//           multiline
//           rows={2}
//         />

//         {/* Submit Button */}
//         <Button
//           type="submit"
//           fullWidth
//           disabled={isSubmitting}
//           startIcon={
//             isSubmitting ? (
//               <CircularProgress size={16} color="inherit" />
//             ) : (
//               <HandHeart size={17} />
//             )
//           }
//           sx={{
//             py: 1.1,
//             borderRadius: 2,
//             fontWeight: 700,
//             fontSize: 13,
//             textTransform: "none",
//             color: "#292524",
//             background: "linear-gradient(90deg, #FACC15, #FDE047)",
//             boxShadow: "0 3px 8px rgba(217, 119, 6, 0.15)",

//             "&:hover": {
//               background: "linear-gradient(90deg, #EAB308, #FACC15)",
//             },

//             "&.Mui-disabled": {
//               backgroundColor: "#FDE68A",
//               color: "#78716C",
//             },
//           }}
//         >
//           {isSubmitting ? "Submitting..." : "Submit Application"}
//         </Button>

//         <Typography
//           sx={{
//             textAlign: "center",
//             color: "#78716C",
//             fontSize: 10,
//             lineHeight: 1.5,
//           }}
//         >
//           Thank you for choosing to make a difference with CareConnect.
//         </Typography>
//       </Box>
//     </Card>
//   );
// };

// export default VolunteerApplicationForm;




import { useState, useEffect } from "react";

import {
  Box,
  Button,
  Card,
  CircularProgress,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import { HandHeart } from "lucide-react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import type { VolunteerApplicationFormData } from "../../types/interface/volunteerApplication.interface";

import { volunteerApplicationSchema } from "../../services/validation/volunteerApplication.schema";

import { VolunteerApplicationInputData } from "../../services/json/volunteerApplicationForm.json";

import DynamicInput from "../common/DynamicInput";
import { useParams } from "react-router-dom";
import { createOpportunityApplicationThunk } from "../../store/slice/opportunityApplicationCrud.slice";

const VolunteerApplicationForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // GET LOGGED-IN USER

  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

const { id } = useParams();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<VolunteerApplicationFormData>({
    resolver: yupResolver(volunteerApplicationSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      skills: "",
      availability: "",
      message: "",
    },
  });

  // AUTO-FILL USER DETAILS

  useEffect(() => {
    if (user) {
      reset({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        skills: "",
        availability: "",
        message: "",
      });
    }
  }, [user, reset]);

  // COMMON INPUT STYLING

  const fieldStyles = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "8px",
      backgroundColor: "#F9FAFB",
      fontSize: "13px",

      "& input": {
        padding: "9px 12px",
      },

      "& fieldset": {
        borderColor: "#E5E7EB",
      },

      "&:hover fieldset": {
        borderColor: "#D97706",
      },

      "&.Mui-focused fieldset": {
        borderColor: "#D97706",
      },
    },

    "& .MuiInputLabel-root": {
      fontSize: "13px",
    },

    "& .MuiInputLabel-root.Mui-focused": {
      color: "#92400E",
    },

    "& .MuiFormHelperText-root": {
      fontSize: "11px",
      marginLeft: "2px",
    },
  };

  // HANDLE FORM SUBMISSION

  // const handleApplication = async (
  //   data: VolunteerApplicationFormData
  // ) => {
  //   try {
  //     setIsSubmitting(true);

  //     console.log("Volunteer Application:", data);

  //     toast.success("Application submitted successfully!");

  //     reset({
  //       name: user?.name || "",
  //       email: user?.email || "",
  //       phone: user?.phone || "",
  //       skills: "",
  //       availability: "",
  //       message: "",
  //     });
  //   } catch (error) {
  //     console.error("Application error:", error);
  //     toast.error("Something went wrong. Please try again.");
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };

  const handleApplication = async (
  data: VolunteerApplicationFormData
) => {
  try {
    if (!user) {
      toast.error("Please login to apply for this opportunity.");
      return;
    }

    if (!id) {
      toast.error("Opportunity not found.");
      return;
    }

    setIsSubmitting(true);

    await dispatch(
      createOpportunityApplicationThunk({
        userId: user.$id,
        opportunityId: id,
        name: data.name,
        email: data.email,
        phone: data.phone,
        skills: data.skills,
        availability: data.availability,
        message: data.message,
      })
    ).unwrap();

    toast.success("Volunteer application submitted successfully!");

    reset({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      skills: "",
      availability: "",
      message: "",
    });

  } catch (error) {
    console.error("Application error:", error);

    toast.error(
      typeof error === "string"
        ? error
        : "Failed to submit application. Please try again."
    );

  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <Card
      sx={{
        width: "100%",
        maxWidth: 440,
        mx: "auto",
        borderRadius: 3,
        overflow: "hidden",
        border: "1px solid #FDE68A",
        backgroundColor: "#FFFFFF",
        boxShadow: "0 8px 28px rgba(41, 37, 36, 0.12)",
      }}
    >
      {/* Form Header */}

      <Box
        sx={{
          background: "linear-gradient(135deg, #292524, #44403C)",
          color: "#FFFFFF",
          px: 2.5,
          py: 2,
        }}
      >
        <Typography
          variant="overline"
          sx={{
            color: "#FACC15",
            fontWeight: 700,
            letterSpacing: 1.3,
            fontSize: 10,
          }}
        >
          VOLUNTEER APPLICATION
        </Typography>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 800,
            mt: 0.2,
            color: "#FFFFFF",
          }}
        >
          Join Our Team
        </Typography>

        <Typography
          sx={{
            mt: 0.5,
            color: "#D6D3D1",
            fontSize: 12,
            lineHeight: 1.5,
          }}
        >
          Your time and kindness can make a meaningful difference.
          Fill in your details to get started.
        </Typography>
      </Box>

      {/* Form Body */}

      <Box
        component="form"
        onSubmit={handleSubmit(handleApplication)}
        sx={{
          p: 2.5,
          display: "flex",
          flexDirection: "column",
          gap: 1.6,
        }}
      >
        <Typography
          variant="subtitle2"
          sx={{
            fontWeight: 700,
            color: "#292524",
          }}
        >
          Personal Information
        </Typography>

        {/* Name, Email and Phone */}

        {VolunteerApplicationInputData.map((field) => (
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

        {/* Skills */}

        <DynamicInput
          label="Skills"
          type="text"
          placeholder="e.g. Teaching, Communication, First Aid"
          register={register("skills")}
          error={!!errors.skills}
          helperText={errors.skills?.message}
          multiline
          rows={2}
        />

        {/* Availability */}

        <TextField
          fullWidth
          size="small"
          select
          label="Availability"
          {...register("availability")}
          error={!!errors.availability}
          helperText={errors.availability?.message}
          sx={fieldStyles}
        >
          <MenuItem value="" disabled>
            Select your availability
          </MenuItem>

          <MenuItem value="Weekdays">Weekdays</MenuItem>
          <MenuItem value="Weekends">Weekends</MenuItem>
          <MenuItem value="Both">Both</MenuItem>
          <MenuItem value="Flexible">Flexible</MenuItem>
        </TextField>

        {/* Message */}

        <DynamicInput
          label="Why do you want to volunteer?"
          type="text"
          placeholder="Tell us about your motivation..."
          register={register("message")}
          error={!!errors.message}
          helperText={errors.message?.message}
          multiline
          rows={2}
        />

        {/* Submit Button */}

        <Button
          type="submit"
          fullWidth
          disabled={isSubmitting}
          startIcon={
            isSubmitting ? (
              <CircularProgress size={16} color="inherit" />
            ) : (
              <HandHeart size={17} />
            )
          }
          sx={{
            py: 1.1,
            borderRadius: 2,
            fontWeight: 700,
            fontSize: 13,
            textTransform: "none",
            color: "#292524",
            background: "linear-gradient(90deg, #FACC15, #FDE047)",
            boxShadow: "0 3px 8px rgba(217, 119, 6, 0.15)",

            "&:hover": {
              background: "linear-gradient(90deg, #EAB308, #FACC15)",
            },

            "&.Mui-disabled": {
              backgroundColor: "#FDE68A",
              color: "#78716C",
            },
          }}
        >
          {isSubmitting ? "Submitting..." : "Submit Application"}
        </Button>

        <Typography
          sx={{
            textAlign: "center",
            color: "#78716C",
            fontSize: 10,
            lineHeight: 1.5,
          }}
        >
          Thank you for choosing to make a difference with CareConnect.
        </Typography>
      </Box>
    </Card>
  );
};

export default VolunteerApplicationForm;
