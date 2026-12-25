
import * as yup from "yup";

export const opportunitySchema = yup.object({
  title: yup
    .string()
    .required("Title is required"),

  description: yup
    .string()
    .required("Description is required"),

  category: yup
    .string()
    .required("Please select a category"),

  type: yup
    .mixed<"volunteer" | "career">()
    .oneOf(["volunteer", "career"])
    .required("Please select opportunity type"),

  iconName: yup
    .string()
    .required("Please select an icon"),

  compensation: yup
    .string()
    .required("Please select compensation"),

  status: yup
    .boolean()
    .required("Please select status"),
});
