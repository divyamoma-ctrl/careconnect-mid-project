// import {
//   Box,
//   Button,
//   Card,
//   CardContent,
//   Container,
//   FormControl,
//   FormControlLabel,
//   FormHelperText,
//   InputLabel,
//   MenuItem,
//   Radio,
//   RadioGroup,
//   Select,
//   Typography,
// } from "@mui/material";

// import { HeartHandshake, Send, ShieldCheck } from "lucide-react";

// import { Controller, useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";

// import { toast } from "sonner";

// import DynamicInput from "../../components/common/DynamicInput";

// import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

// import { createSupportRequestThunk } from "../../store/slice/supportRequestCrud.slice";

// import type { SupportRequestPayload } from "../../types/interface/supportRequest.interface";
// import { supportRequestSchema, type SupportRequestFormValues } from "../../services/validation/supportRequest.validation";
// import supportRequestFormData from "../../services/json/supportRequestForm.json";

// const womenCategories = [
//   "Domestic Violence Support",
//   "Shelter Support",
//   "Legal Assistance",
//   "Medical Assistance",
//   "Counselling Support",
//   "Education and Skill Development",
//   "Other",
// ];

// const childCategories = [
//   "Child Protection",
//   "Education Support",
//   "Medical Assistance",
//   "Nutrition Support",
//   "Shelter and Care",
//   "Abandoned or Vulnerable Child",
//   "Other",
// ];

// const SupportRequestForm = () => {
//   const dispatch = useAppDispatch();

//   const { user, isAuthenticate } = useAppSelector(
//     (state) => state.auth,
//   );

//   const { isLoading } = useAppSelector(
//     (state) => state.supportRequest,
//   );

//   const {
//     register,
//     handleSubmit,
//     control,
//     watch,
//     reset,
//     setValue,
//     formState: { errors },
//   } = useForm<SupportRequestFormValues>({
//     resolver: yupResolver(supportRequestSchema),
//     defaultValues: {
//       requestFor: "self",
//       beneficiaryName: "",
//       beneficiaryPhone: "",
//       supportType: "women",
//       category: "",
//       subject: "",
//       message: "",
//       location: "",
//     },
//   });

//   // Get selected values directly from React Hook Form
//   const requestFor = watch("requestFor");
//   const selectedSupportType = watch("supportType");

//   // Show categories according to selected support type
//   const categories =
//     selectedSupportType === "women"
//       ? womenCategories
//       : childCategories;

//   // Submit support request
//   const onSubmit = async (formData: SupportRequestFormValues) => {

//     console.log("Submitted Support request formData:", formData);
//     if (!isAuthenticate || !user?.$id) {

//       toast.error("Please login to submit a support request.");
//       return;
//     }

//     const payload: SupportRequestPayload = {
//       userId: user.$id,

//       requestFor: formData.requestFor,

//       beneficiaryName:
//         formData.requestFor === "other"
//           ? formData.beneficiaryName.trim()
//           : user.name || null,

//       beneficiaryPhone:
//         formData.beneficiaryPhone.trim() || null,

//       supportType: formData.supportType,

//       category: formData.category,

//       subject: formData.subject.trim(),

//       message: formData.message.trim(),

//       location: formData.location.trim() || null,
//     };

//     try {
//       await dispatch(
//         createSupportRequestThunk(payload),
//       ).unwrap();

//       toast.success(
//         "Your support request has been submitted successfully.",
//       );

//       reset({
//         requestFor: "self",
//         beneficiaryName: "",
//         beneficiaryPhone: "",
//         supportType: "women",
//         category: "",
//         subject: "",
//         message: "",
//         location: "",
//       });
//     } catch (error) {
//       toast.error(
//         typeof error === "string"
//           ? error
//           : "Unable to submit your request. Please try again.",
//       );
//     }
//   };

//   return (
//     <Container maxWidth="md" sx={{ py: 6 }}>
//       <Card
//         elevation={3}
//         sx={{
//           borderRadius: 3,
//           overflow: "hidden",
//         }}
//       >
//         {/* Header */}
//         <Box
//           sx={{
//             bgcolor: "primary.main",
//             px: 3,
//             py: 3,
//           }}
//         >
//           <Box
//             sx={{
//               display: "flex",
//               alignItems: "center",
//               gap: 1.5,
//               mb: 1,
//             }}
//           >
//             <HeartHandshake size={30} />

//             <Typography
//               variant="h5"
//             //   fontWeight={700}
//               sx={{ fontFamily: "Fredoka" }}
//             >
//               Request Support
//             </Typography>
//           </Box>

//           <Typography variant="body2">
//             Tell us about your situation. Our team will review
//             your request and assess the appropriate support options.
//           </Typography>
//         </Box>

//         <CardContent sx={{ p: { xs: 2, sm: 4 } }}>
//           {/* Privacy information */}
//           <Box
//             sx={{
//               display: "flex",
//               alignItems: "center",
//               gap: 1,
//               mb: 3,
//               color: "text.secondary",
//             }}
//           >
//             <ShieldCheck size={20} />

//             <Typography variant="body2">
//               Your information will be handled with care and
//               shared only with authorized personnel as needed.
//             </Typography>
//           </Box>

//           <Box
//             component="form"
//             onSubmit={handleSubmit(onSubmit)}
//             noValidate
//           >
//             {/* Request For */}
//             <Typography sx={{fontWeight:600, mb:1}}>
//               Who needs support?
//             </Typography>

//             <Controller
//               name="requestFor"
//               control={control}
//               render={({ field }) => (
//                 <FormControl error={!!errors.requestFor}>
//                   <RadioGroup
//                     row
//                     value={field.value}
//                     onChange={field.onChange}
//                   >
//                     <FormControlLabel
//                       value="self"
//                       control={<Radio />}
//                       label="Myself"
//                     />

//                     <FormControlLabel
//                       value="other"
//                       control={<Radio />}
//                       label="Someone else"
//                     />
//                   </RadioGroup>

//                   <FormHelperText>
//                     {errors.requestFor?.message}
//                   </FormHelperText>
//                 </FormControl>
//               )}
//             />

//             {/* Dynamic Form Fields */}
//             {supportRequestFormData.map((field) => {
//               if (
//                 field.showWhen === "other" &&
//                 requestFor !== "other"
//               ) {
//                 return null;
//               }

//               const fieldError = errors[field.name];

//               return (
//                 <Box key={field.name} sx={{ mb: 1 }}>
//                   <DynamicInput
//                     label={field.label}
//                     type={field.type}
//                     placeholder={field.placeholder}
//                     register={register(field.name)}
//                     error={!!fieldError}
//                     helperText={fieldError?.message}
//                     multiline={field.multiline}
//                     rows={field.rows}
//                   />
//                 </Box>
//               );
//             })}

//             {/* Support Type */}
//             <Typography sx={{fontWeight:600, mt:2, mb:1}}>
//               Type of Support
//             </Typography>

//             <Controller
//               name="supportType"
//               control={control}
//               render={({ field }) => (
//                 <FormControl
//                   fullWidth
//                   error={!!errors.supportType}
//                 >
//                   <InputLabel shrink>
//                     Support Type
//                   </InputLabel>

//                   <Select
//                     {...field}
//                     label="Support Type"
//                     onChange={(event) => {
//                       const value = event.target.value as
//                         | "women"
//                         | "child";

//                       field.onChange(value);

//                       // Clear old category when support type changes
//                       setValue("category", "", {
//                         shouldValidate: true,
//                       });
//                     }}
//                   >
//                     <MenuItem value="women">
//                       Women Support
//                     </MenuItem>

//                     <MenuItem value="child">
//                       Child Welfare
//                     </MenuItem>
//                   </Select>

//                   <FormHelperText>
//                     {errors.supportType?.message}
//                   </FormHelperText>
//                 </FormControl>
//               )}
//             />

// {/* CATEGORY */}

// <Controller
//   name="category"
//   control={control}
//   render={({ field }) => (
//     <FormControl
//       fullWidth
//       margin="normal"
//       size="small"
//       error={!!errors.category}
//     >
//       <InputLabel id="category-label">
//         Category
//       </InputLabel>

//       <Select
//         {...field}
//         value={field.value || ""}
//         labelId="category-label"
//         label="Category"
//         displayEmpty
//       >
//         {/* <MenuItem value="" disabled>
//           <em>Please select category</em>
//         </MenuItem> */}

//         {categories.map((category) => (
//           <MenuItem key={category} value={category}>
//             {category}
//           </MenuItem>
//         ))}
//       </Select>

//       <FormHelperText>
//         {errors.category?.message}
//       </FormHelperText>
//     </FormControl>
//   )}
// />

//             {/* Submit Button */}
//             <Button
//               type="submit"
//               variant="contained"
//               color="primary"
//               fullWidth
//               disabled={isLoading}
//               startIcon={<Send size={18} />}
//               sx={{
//                 mt: 3,
//                 py: 1.3,
//                 fontWeight: 700,
//                 borderRadius: 2,
//                 color: "text.primary",
//               }}
//             >
//               {isLoading
//                 ? "Submitting..."
//                 : "Submit Support Request"}
//             </Button>
//           </Box>
//         </CardContent>
//       </Card>
//     </Container>
//   );
// };

// export default SupportRequestForm;

// import {
//   Box,
//   Button,
//   Card,
//   CardContent,
//   Container,
//   FormControl,
//   FormControlLabel,
//   FormHelperText,
//   InputLabel,
//   MenuItem,
//   Radio,
//   RadioGroup,
//   Select,
//   Typography,
//   IconButton,
// } from "@mui/material";

// import {
//   HeartHandshake,
//   Send,
//   ShieldCheck,
//   UploadCloud,
//   X,
// } from "lucide-react";

// import { Controller, useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { toast } from "sonner";

// import DynamicInput from "../../components/common/DynamicInput";

// import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

// import { createSupportRequestThunk } from "../../store/slice/supportRequestCrud.slice";

// import {
//   uploadSupportDocument,
//   deleteSupportDocument,
// } from "../../services/helper/api-functions/supportRequest.function";

// import type {
//   SupportRequestPayload,
//   SupportRequestAttachment,
// } from "../../types/interface/supportRequest.interface";

// import {
//   supportRequestSchema,
//   type SupportRequestFormValues,
// } from "../../services/validation/supportRequest.validation";

// import supportRequestFormData from "../../services/json/supportRequestForm.json";

// const womenCategories = [
//   "Domestic Violence Support",
//   "Shelter Support",
//   "Legal Assistance",
//   "Medical Assistance",
//   "Counselling Support",
//   "Education and Skill Development",
//   "Other",
// ];

// const childCategories = [
//   "Child Protection",
//   "Education Support",
//   "Medical Assistance",
//   "Nutrition Support",
//   "Shelter and Care",
//   "Abandoned or Vulnerable Child",
//   "Other",
// ];

// const SupportRequestForm = () => {
//   const dispatch = useAppDispatch();

//   const { user, isAuthenticate } = useAppSelector(
//     (state) => state.auth,
//   );

//   const { isLoading } = useAppSelector(
//     (state) => state.supportRequest,
//   );

//   const {
//     register,
//     handleSubmit,
//     control,
//     watch,
//     reset,
//     setValue,
//     formState: { errors },
//   } = useForm<SupportRequestFormValues>({
//     resolver: yupResolver(supportRequestSchema),
//     defaultValues: {
//       requestFor: "self",
//       beneficiaryName: "",
//       beneficiaryPhone: "",
//       supportType: "women",
//       category: "",
//       subject: "",
//       message: "",
//       location: "",
//       attachments: [],
//     },
//   });

//   const requestFor = watch("requestFor");
//   const selectedSupportType = watch("supportType");

//   const categories =
//     selectedSupportType === "women"
//       ? womenCategories
//       : childCategories;

//   // SUBMIT SUPPORT REQUEST
//   const onSubmit = async (formData: SupportRequestFormValues) => {
//     if (!isAuthenticate || !user?.$id) {
//       toast.error("Please login to submit a support request.");
//       return;
//     }

//     const uploadedAttachments: SupportRequestAttachment[] = [];

//     try {
//       // UPLOAD SELECTED FILES
//       for (const file of formData.attachments ?? []) {
//         const uploadedFile = await uploadSupportDocument(file);
//         uploadedAttachments.push(uploadedFile);
//       }

//       const payload: SupportRequestPayload = {
//         userId: user.$id,

//         requestFor: formData.requestFor,

//         beneficiaryName:
//           formData.requestFor === "other"
//             ? formData.beneficiaryName.trim()
//             : user.name || null,

//         beneficiaryPhone:
//           formData.beneficiaryPhone.trim() || null,

//         supportType: formData.supportType,

//         category: formData.category,

//         subject: formData.subject.trim(),

//         message: formData.message.trim(),

//         location: formData.location.trim() || null,

//         attachments: uploadedAttachments,
//       };

//       await dispatch(
//         createSupportRequestThunk(payload),
//       ).unwrap();

//       toast.success(
//         "Your support request has been submitted successfully.",
//       );

//       reset({
//         requestFor: "self",
//         beneficiaryName: "",
//         beneficiaryPhone: "",
//         supportType: "women",
//         category: "",
//         subject: "",
//         message: "",
//         location: "",
//         attachments: [],
//       });
//     } catch (error) {
//       // REMOVE UPLOADED FILES IF REQUEST CREATION FAILS
//       for (const attachment of uploadedAttachments) {
//         try {
//           await deleteSupportDocument(attachment.fileId);
//         } catch (deleteError) {
//           console.error("Unable to clean up uploaded file:", deleteError);
//         }
//       }

//       toast.error(
//         typeof error === "string"
//           ? error
//           : "Unable to submit your request. Please try again.",
//       );
//     }
//   };

//   return (
//     <Container maxWidth="md" sx={{ py: 3 }}>
//       <Card
//         elevation={2}
//         sx={{
//           borderRadius: 3,
//           overflow: "hidden",
//         }}
//       >
//         {/* HEADER */}
//         <Box
//           sx={{
//             bgcolor: "primary.main",
//             px: { xs: 2, sm: 3 },
//             py: 2,
//           }}
//         >
//           <Box display="flex" alignItems="center" gap={1} mb={0.5}>
//             <HeartHandshake size={25} />

//             <Typography variant="h5" sx={{ fontFamily: "Fredoka" }}>
//               Request Support
//             </Typography>
//           </Box>

//           <Typography variant="body2">
//             Tell us about your situation. Our team will review
//             your request and assess the appropriate support options.
//           </Typography>
//         </Box>

//         <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
//           {/* PRIVACY INFORMATION */}
//           <Box
//             display="flex"
//             alignItems="center"
//             gap={1}
//             mb={2}
//             color="text.secondary"
//           >
//             <ShieldCheck size={19} />

//             <Typography variant="body2">
//               Your information will be handled with care and
//               shared only with authorized personnel.
//             </Typography>
//           </Box>

//           <Box
//             component="form"
//             onSubmit={handleSubmit(onSubmit)}
//             noValidate
//           >
//             {/* REQUEST FOR */}
//             <Typography fontWeight={600} mb={0.5}>
//               Who needs support?
//             </Typography>

//             <Controller
//               name="requestFor"
//               control={control}
//               render={({ field }) => (
//                 <FormControl error={!!errors.requestFor}>
//                   <RadioGroup
//                     row
//                     value={field.value}
//                     onChange={field.onChange}
//                   >
//                     <FormControlLabel
//                       value="self"
//                       control={<Radio size="small" />}
//                       label="Myself"
//                     />

//                     <FormControlLabel
//                       value="other"
//                       control={<Radio size="small" />}
//                       label="Someone else"
//                     />
//                   </RadioGroup>

//                   <FormHelperText>
//                     {errors.requestFor?.message}
//                   </FormHelperText>
//                 </FormControl>
//               )}
//             />

//             {/* DYNAMIC FIELDS */}
//             {supportRequestFormData.map((field) => {
//               if (
//                 field.showWhen === "other" &&
//                 requestFor !== "other"
//               ) {
//                 return null;
//               }

//               const fieldError = errors[field.name];

//               return (
//                 <Box key={field.name} sx={{ mb: 1.5 }}>
//                   <DynamicInput
//                     label={field.label}
//                     type={field.type}
//                     placeholder={field.placeholder}
//                     register={register(field.name)}
//                     error={!!fieldError}
//                     helperText={fieldError?.message}
//                     multiline={field.multiline}
//                     rows={field.rows}
//                   />
//                 </Box>
//               );
//             })}

//             {/* SUPPORT TYPE */}
//             <Typography fontWeight={600} mb={0.5} mt={1}>
//               Type of Support
//             </Typography>

//             <Controller
//               name="supportType"
//               control={control}
//               render={({ field }) => (
//                 <FormControl fullWidth size="small" error={!!errors.supportType}>
//                   <InputLabel shrink>Support Type</InputLabel>

//                   <Select
//                     {...field}
//                     label="Support Type"
//                     onChange={(event) => {
//                       field.onChange(event.target.value);

//                       setValue("category", "", {
//                         shouldValidate: true,
//                       });
//                     }}
//                   >
//                     <MenuItem value="women">Women Support</MenuItem>
//                     <MenuItem value="child">Child Welfare</MenuItem>
//                   </Select>

//                   <FormHelperText>
//                     {errors.supportType?.message}
//                   </FormHelperText>
//                 </FormControl>
//               )}
//             />

//             {/* CATEGORY */}
//             <Controller
//               name="category"
//               control={control}
//               render={({ field }) => (
//                 <FormControl
//                   fullWidth
//                   margin="dense"
//                   size="small"
//                   error={!!errors.category}
//                 >
//                   <InputLabel id="category-label">Category</InputLabel>

//                   <Select
//                     {...field}
//                     value={field.value || ""}
//                     labelId="category-label"
//                     label="Category"
//                   >
//                     {categories.map((category) => (
//                       <MenuItem key={category} value={category}>
//                         {category}
//                       </MenuItem>
//                     ))}
//                   </Select>

//                   <FormHelperText>
//                     {errors.category?.message}
//                   </FormHelperText>
//                 </FormControl>
//               )}
//             />

//             {/* OPTIONAL FILE UPLOAD */}
//             <Box mt={2} mb={1}>
//               <Typography fontWeight={600} mb={0.5}>
//                 Supporting Documents (Optional)
//               </Typography>

//               <Typography variant="caption" color="text.secondary">
//                 Upload relevant prescriptions, reports or images.
//                 PDF, JPG, JPEG and PNG. Maximum 5 MB per file.
//               </Typography>

//               <Controller
//                 name="attachments"
//                 control={control}
//                 render={({ field }) => (
//                   <Box mt={1}>
//                     <Button
//                       component="label"
//                       variant="outlined"
//                       size="small"
//                       startIcon={<UploadCloud size={17} />}
//                       sx={{ textTransform: "none" }}
//                     >
//                       Choose Files

//                       <input
//                         hidden
//                         type="file"
//                         multiple
//                         accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
//                         onChange={(event) => {
//                           const selectedFiles = Array.from(
//                             event.target.files || [],
//                           );

//                           field.onChange([
//                             ...(field.value || []),
//                             ...selectedFiles,
//                           ]);

//                           // Allow selecting the same file again
//                           event.target.value = "";
//                         }}
//                       />
//                     </Button>

//                     {field.value?.map((file, index) => (
//                       <Box
//                         key={`${file.name}-${index}`}
//                         display="flex"
//                         alignItems="center"
//                         justifyContent="space-between"
//                         gap={1}
//                         mt={0.5}
//                         p={0.75}
//                         border="1px solid"
//                         borderColor="divider"
//                         borderRadius={1}
//                       >
//                         <Box minWidth={0}>
//                           <Typography
//                             variant="body2"
//                             noWrap
//                           >
//                             {file.name}
//                           </Typography>

//                           <Typography
//                             variant="caption"
//                             color="text.secondary"
//                           >
//                             {(file.size / (1024 * 1024)).toFixed(2)} MB
//                           </Typography>
//                         </Box>

//                         <IconButton
//                           size="small"
//                           aria-label={`Remove ${file.name}`}
//                           onClick={() => {
//                             field.onChange(
//                               field.value.filter(
//                                 (_, fileIndex) => fileIndex !== index,
//                               ),
//                             );
//                           }}
//                         >
//                           <X size={17} />
//                         </IconButton>
//                       </Box>
//                     ))}

//                     {errors.attachments?.message && (
//                       <FormHelperText error>
//                         {errors.attachments.message}
//                       </FormHelperText>
//                     )}
//                   </Box>
//                 )}
//               />
//             </Box>

//             {/* SUBMIT */}
//             <Button
//               type="submit"
//               variant="contained"
//               color="primary"
//               fullWidth
//               disabled={isLoading}
//               startIcon={<Send size={17} />}
//               sx={{
//                 mt: 2,
//                 py: 1.1,
//                 fontWeight: 700,
//                 borderRadius: 2,
//                 color: "text.primary",
//               }}
//             >
//               {isLoading ? "Submitting..." : "Submit Support Request"}
//             </Button>
//           </Box>
//         </CardContent>
//       </Card>
//     </Container>
//   );
// };

// export default SupportRequestForm;

import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  FormControl,
  FormControlLabel,
  FormHelperText,
  InputLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  Typography,
  IconButton,
} from "@mui/material";

import {
  HeartHandshake,
  Send,
  ShieldCheck,
  UploadCloud,
  X,
  FileText,
} from "lucide-react";

import { Controller, useForm, } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";

import DynamicInput from "../../components/common/DynamicInput";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import { createSupportRequestThunk } from "../../store/slice/supportRequestCrud.slice";

import {
  uploadSupportDocument,
  deleteSupportDocument,
} from "../../services/helper/api-functions/supportRequest.function";

import type {
  SupportRequestPayload,
  SupportRequestAttachment,
} from "../../types/interface/supportRequest.interface";

import {
  supportRequestSchema,
  type SupportRequestFormValues,
} from "../../services/validation/supportRequest.validation";

import supportRequestFormData from "../../services/json/supportRequestForm.json";
import { useEffect } from "react";

const womenCategories = [
  "Domestic Violence Support",
  "Shelter Support",
  "Legal Assistance",
  "Medical Assistance",
  "Counselling Support",
  "Education and Skill Development",
  "Other",
];

const childCategories = [
  "Child Protection",
  "Education Support",
  "Medical Assistance",
  "Nutrition Support",
  "Shelter and Care",
  "Abandoned or Vulnerable Child",
  "Other",
];

const inputStyles = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    backgroundColor: "#FFFFFF",
  },
};

const SupportRequestForm = () => {
  const dispatch = useAppDispatch();

  const { user, isAuthenticate } = useAppSelector((state) => state.auth);

  const { isLoading } = useAppSelector((state) => state.supportRequest);

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<SupportRequestFormValues>({
    resolver: yupResolver(supportRequestSchema),
   defaultValues: {
  requestFor: "self",
  beneficiaryName: user?.name || "",
  beneficiaryPhone: user?.phone || "",
  relationship: "",
  supportType: "women",
  category: "",
  subject: "",
  message: "",
  location: "",
  attachments: [],
},
  });

  const requestFor = watch("requestFor");
  const selectedSupportType = watch("supportType");

  useEffect(() => {
  if (requestFor === "self") {
    setValue("beneficiaryName", user?.name || "");
    setValue("beneficiaryPhone", user?.phone || "");
  } else {
    setValue("beneficiaryName", "");
    setValue("beneficiaryPhone", "");
  }
}, [requestFor, user, setValue]);

  const categories =
    selectedSupportType === "women" ? womenCategories : childCategories;

  // SUBMIT SUPPORT REQUEST
  const onSubmit = async (formData: SupportRequestFormValues) => {
    if (!isAuthenticate || !user?.$id) {
      toast.error("Please login to submit a support request.");
      return;
    }

    const uploadedAttachments: SupportRequestAttachment[] = [];

    try {
      // UPLOAD FILES TO APPWRITE STORAGE
      for (const file of formData.attachments ?? []) {
        const uploadedFile = await uploadSupportDocument(file);
        uploadedAttachments.push(uploadedFile);
      }

      const payload: SupportRequestPayload = {
        userId: user.$id,

        requestFor: formData.requestFor,

        beneficiaryName:
          formData.requestFor === "other"
            ? formData.beneficiaryName.trim()
            : user.name || null,

        beneficiaryPhone: formData.beneficiaryPhone.trim() || null,

        relationship:
          formData.requestFor === "other" ? formData.relationship : null,

        supportType: formData.supportType,

        category: formData.category,

        subject: formData.subject.trim(),

        message: formData.message.trim(),

        location: formData.location.trim() || null,

        attachments: uploadedAttachments,
      };

      await dispatch(createSupportRequestThunk(payload)).unwrap();

      toast.success("Your support request has been submitted successfully.");

      reset({
        requestFor: "self",
  beneficiaryName: user?.name || "",
  beneficiaryPhone: user?.phone || "",
  supportType: "women",
  relationship: "",
  category: "",
  subject: "",
  message: "",
  location: "",
  attachments: [],
      });
    } catch (error) {
      // CLEAN UP FILES IF REQUEST CREATION FAILS
      for (const attachment of uploadedAttachments) {
        try {
          await deleteSupportDocument(attachment.fileId);
        } catch (deleteError) {
          console.error("Unable to delete uploaded file:", deleteError);
        }
      }

      toast.error(
        typeof error === "string"
          ? error
          : "Unable to submit your request. Please try again.",
      );
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: { xs: 2, sm: 3 } }}>
      <Card
        elevation={0}
        sx={{
          borderRadius: 3,
          overflow: "hidden",
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "0 4px 20px rgba(23, 23, 23, 0.04)",
        }}
      >
        {/* HEADER */}
        <Box
          sx={{
            bgcolor: "primary.main",
            px: { xs: 2, sm: 3 },
            py: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
            <HeartHandshake size={25} />

            <Typography
              variant="h5"
              sx={{ fontFamily: "Fredoka, Inter, sans-serif", fontWeight: 700 }}
            >
              Request Support
            </Typography>
          </Box>

          <Typography variant="body2" color="text.primary">
            Tell us about your situation. Our team will review your request and
            assess the appropriate support options.
          </Typography>
        </Box>

        <CardContent
          sx={{
            p: { xs: 2, sm: 3 },
            "&:last-child": { pb: 3 },
          }}
        >
          {/* PRIVACY INFORMATION */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              mb: 2,
              p: 1.2,
              borderRadius: 2,
              bgcolor: "#FEFCE8",
            }}
          >
            <ShieldCheck size={19} color="#A16207" />

            <Typography variant="body2" color="text.secondary">
              Your information will be handled with care and shared only with
              authorized personnel.
            </Typography>
          </Box>

          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* REQUEST FOR */}
            <Typography sx={{ fontWeight: 600, fontSize: "0.95rem", mb: 0.3 }}>
              Who needs support?
            </Typography>

            <Controller
              name="requestFor"
              control={control}
              render={({ field }) => (
                <FormControl error={!!errors.requestFor}>
                  <RadioGroup row value={field.value} onChange={field.onChange}>
                    <FormControlLabel
                      value="self"
                      control={<Radio size="small" />}
                      label="Myself"
                    />

                    <FormControlLabel
                      value="other"
                      control={<Radio size="small" />}
                      label="Someone else"
                    />
                  </RadioGroup>

                  <FormHelperText>{errors.requestFor?.message}</FormHelperText>
                </FormControl>
              )}
            />

            {/* DYNAMIC FORM FIELDS */}
            {supportRequestFormData.map((field) => {
              if (field.showWhen === "other" && requestFor !== "other") {
                return null;
              }

              const fieldError = errors[field.name];

              return (
                <Box key={field.name} sx={{ mb: 1.5 }}>
                  {(![
                    "beneficiaryName",
                
                    "relationship",
                  ].includes(field.name) ||
                    requestFor === "other") && (
                    <DynamicInput
                      label={field.label}
                      type={field.type}
                      placeholder={field.placeholder}
                      register={register(field.name)}
                      error={!!fieldError}
                      helperText={fieldError?.message}
                      multiline={field.multiline}
                      rows={field.rows}
                    />
                  )}
                </Box>
              );
            })}

            {/* SUPPORT TYPE */}
            <Typography
              sx={{ fontWeight: 600, fontSize: "0.95rem", mb: 0.7, mt: 1 }}
            >
              Type of Support
            </Typography>

            <Controller
              name="supportType"
              control={control}
              render={({ field }) => (
                <FormControl
                  fullWidth
                  size="small"
                  error={!!errors.supportType}
                  sx={inputStyles}
                >
                  <InputLabel shrink>Support Type</InputLabel>

                  <Select
                    {...field}
                    label="Support Type"
                    onChange={(event) => {
                      field.onChange(event.target.value);

                      setValue("category", "", {
                        shouldValidate: true,
                      });
                    }}
                  >
                    <MenuItem value="women">Women Support</MenuItem>

                    <MenuItem value="child">Child Welfare</MenuItem>
                  </Select>

                  <FormHelperText>{errors.supportType?.message}</FormHelperText>
                </FormControl>
              )}
            />

            {/* CATEGORY */}
            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <FormControl
                  fullWidth
                  margin="dense"
                  size="small"
                  error={!!errors.category}
                  sx={inputStyles}
                >
                  <InputLabel id="category-label">Category</InputLabel>

                  <Select
                    {...field}
                    value={field.value || ""}
                    labelId="category-label"
                    label="Category"
                  >
                    {categories.map((category) => (
                      <MenuItem key={category} value={category}>
                        {category}
                      </MenuItem>
                    ))}
                  </Select>

                  <FormHelperText>{errors.category?.message}</FormHelperText>
                </FormControl>
              )}
            />

            {/* SUPPORTING DOCUMENTS */}
            <Box sx={{ mt: 2, mb: 1 }}>
              <Typography
                sx={{ fontWeight: 600, fontSize: "0.95rem", mb: 0.3 }}
              >
                Supporting Documents (Optional)
              </Typography>

              <Typography variant="caption" color="text.secondary">
                Upload relevant prescriptions, reports or images. PDF, JPG, JPEG
                and PNG · Maximum 5 MB per file.
              </Typography>

              <Controller
                name="attachments"
                control={control}
                render={({ field }) => (
                  <Box sx={{ mt: 1 }}>
                    <Button
                      component="label"
                      variant="outlined"
                      color="primary"
                      size="small"
                      startIcon={<UploadCloud size={17} />}
                      sx={{
                        textTransform: "none",
                        borderStyle: "dashed",
                        py: 0.8,
                      }}
                    >
                      Choose Files
                      <input
                        hidden
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                        onChange={(event) => {
                          const selectedFiles = Array.from(
                            event.target.files || [],
                          );

                          field.onChange([
                            ...(field.value || []),
                            ...selectedFiles,
                          ]);

                          event.target.value = "";
                        }}
                      />
                    </Button>

                    {/* SELECTED FILES */}
                    {field.value?.map((file, index) => (
                      <Box
                        key={`${file.name}-${index}`}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 1,
                          mtt: 0.7,
                          px: 1.2,
                          py: 0.7,
                          border: "1px solid",
                          borderColor: "divider",
                          borderRadius: 2,
                          bgcolor: "#FAFAFA",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            minWidth: 0,
                          }}
                        >
                          <FileText size={18} color="#A16207" />

                          <Box sx={{ minWidth: 0 }}>
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 500 }}
                              noWrap
                            >
                              {file.name}
                            </Typography>

                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              {(file.size / (1024 * 1024)).toFixed(2)} MB
                            </Typography>
                          </Box>
                        </Box>

                        <IconButton
                          size="small"
                          color="error"
                          aria-label={`Remove ${file.name}`}
                          onClick={() => {
                            field.onChange(
                              field.value.filter(
                                (_, fileIndex) => fileIndex !== index,
                              ),
                            );
                          }}
                        >
                          <X size={17} />
                        </IconButton>
                      </Box>
                    ))}

                    {errors.attachments?.message && (
                      <FormHelperText error>
                        {errors.attachments.message}
                      </FormHelperText>
                    )}
                  </Box>
                )}
              />
            </Box>

            {/* SUBMIT BUTTON */}
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              disabled={isLoading}
              startIcon={<Send size={17} />}
              sx={{
                mt: 2,
                py: 1.1,
                fontWeight: 700,
                borderRadius: 2,
              }}
            >
              {isLoading ? "Submitting..." : "Submit Support Request"}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default SupportRequestForm;
