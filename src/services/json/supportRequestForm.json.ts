export interface SupportRequestField {
  name:
    | "beneficiaryName"
    | "beneficiaryPhone"
    | "relationship"
    | "subject"
    | "location"
    | "message";
  label: string;
  type: string;
  placeholder: string;
  multiline: boolean;
  rows?: number;
  showWhen?: "other";
}

const supportRequestFormData: SupportRequestField[] = [
  {
    name: "beneficiaryName",
    label: "Beneficiary Name",
    type: "text",
    placeholder: "Enter beneficiary name",
    multiline: false,
    showWhen: "other",
  },
  {
    name: "beneficiaryPhone",
    label: "Beneficiary Phone",
    type: "tel",
    placeholder: "Enter beneficiary phone number (optional)",
    multiline: false,
  },
  {
    name: "relationship",
    label: "Relationship with Beneficiary",
    type: "text",
    placeholder: "e.g. Mother, Friend, Neighbour",
    showWhen: "other",
      multiline: false,

  },
  {
    name: "subject",
    label: "Subject",
    type: "text",
    placeholder: "Briefly describe the support needed",
    multiline: false,
  },
  {
    name: "location",
    label: "Location",
    type: "text",
    placeholder: "Enter locality or nearby landmark (optional)",
    multiline: false,
  },
  {
    name: "message",
    label: "Describe Your Situation",
    type: "text",
    placeholder: "Explain the situation and the assistance required",
    multiline: true,
    rows: 4,
  },
];

export default supportRequestFormData;
