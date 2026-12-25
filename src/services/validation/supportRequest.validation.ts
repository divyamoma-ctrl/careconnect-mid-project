



// import * as yup from "yup";

// export const supportRequestSchema = yup.object({
//   requestFor: yup
//     .mixed<"self" | "other">()
//     .oneOf(["self", "other"])
//     .required("Please select who needs support"),

//   beneficiaryName: yup.string().ensure().when("requestFor", {
//     is: "other",
//     then: (schema) =>
//       schema.trim().required("Beneficiary name is required"),
//     otherwise: (schema) => schema.ensure(),
//   }),

//   beneficiaryPhone: yup
//     .string()
//     .ensure()
//     .trim()
//     .matches(/^[0-9]{10}$/, {
//       message: "Enter a valid 10-digit phone number",
//       excludeEmptyString: true,
//     }),

//   supportType: yup
//     .mixed<"women" | "child">()
//     .oneOf(["women", "child"])
//     .required("Please select a support type"),

//   category: yup
//     .string()
//     .required("Please select a category"),

//   subject: yup
//     .string()
//     .trim()
//     .required("Subject is required")
//     .max(100, "Subject cannot exceed 100 characters"),

//   message: yup
//     .string()
//     .trim()
//     .required("Please describe your situation")
//     .min(20, "Please enter at least 20 characters"),

//   location: yup.string().ensure().trim(),
// });

// export type SupportRequestFormValues = yup.InferType<
//   typeof supportRequestSchema
// >;




import * as yup from "yup";

const allowedFileTypes = [
  "application/pdf",
  "image/jpeg",
  "image/png",
];

const maxFileSize = 5 * 1024 * 1024;

export const supportRequestSchema = yup.object({
  requestFor: yup
    .mixed<"self" | "other">()
    .oneOf(["self", "other"])
    .required("Please select who needs support"),

  beneficiaryName: yup.string().ensure().when("requestFor", {
    is: "other",
    then: (schema) =>
      schema.trim().required("Beneficiary name is required"),
    otherwise: (schema) => schema.ensure(),
  }),

  beneficiaryPhone: yup
    .string()
    .ensure()
    .trim()
    .matches(/^[0-9]{10}$/, {
      message: "Enter a valid 10-digit phone number",
      excludeEmptyString: true,
    }),

    relationship: yup.string().ensure().when("requestFor", {
  is: "other",
  then: (schema) =>
    schema.trim().required("Please enter your relationship"),
  otherwise: (schema) => schema.notRequired(),
}),

  supportType: yup
    .mixed<"women" | "child">()
    .oneOf(["women", "child"])
    .required("Please select a support type"),

  category: yup
    .string()
    .required("Please select a category"),

  subject: yup
    .string()
    .trim()
    .required("Subject is required")
    .max(100, "Subject cannot exceed 100 characters"),

  message: yup
    .string()
    .trim()
    .required("Please describe your situation")
    .min(20, "Please enter at least 20 characters"),

  location: yup.string().ensure().trim(),

  attachments: yup
    .mixed<File[]>()
    .default([])
    .test("file-type", "Only PDF, JPG, JPEG and PNG files are allowed", (files) =>
      !files || files.every((file) => allowedFileTypes.includes(file.type)),
    )
    .test("file-size", "Each file must be 5 MB or smaller", (files) =>
      !files || files.every((file) => file.size <= maxFileSize),
    ),
});

export type SupportRequestFormValues = yup.InferType<
  typeof supportRequestSchema
>;
