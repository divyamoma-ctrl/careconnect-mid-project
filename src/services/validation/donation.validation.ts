
import * as yup from "yup";

export const donorDetailsSchema = yup.object({
  name: yup
    .string()
    .required("Donor name is required")
    .min(3, "Name must be at least 3 characters"),

  email: yup
    .string()
    .required("Email is required")
    .email("Enter a valid email address"),

  mobile: yup
    .string()
    .required("Mobile number is required")
    .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),

  city: yup
    .string()
    .required("City is required"),

  state: yup
    .string()
    .required("State is required"),

  pincode: yup
    .string()
    .required("PIN code is required")
    .matches(/^[1-9][0-9]{5}$/, "Enter a valid 6-digit PIN code"),

  country: yup
    .string()
    .required("Country is required"),

  pan: yup
  .string()
  .notRequired()
  .test(
    "pan-format",
    "Enter a valid PAN number",
    (value) => {
      return !value || /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(value);
    }
  ),
  
  isAnonymous: yup
    .boolean()
    .required(),
});
