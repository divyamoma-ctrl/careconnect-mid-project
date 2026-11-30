// // export interface CampaignFormDataType {
// //   name: "donorName" | "email" | "phone" | "amount";
// //   label: string;
// //   type: "text" | "email" | "tel" | "number";
// //   placeholder: string;
// // }



// // export const campaignFormData: CampaignFormDataType[] = [
// //   {
// //     name: "donorName",
// //     label: "Full Name",
// //     type: "text",
// //     placeholder: "Enter your full name",
// //   },
// //   {
// //     name: "email",
// //     label: "Email Address",
// //     type: "email",
// //     placeholder: "Enter your email",
// //   },
// //   {
// //     name: "phone",
// //     label: "Phone Number (Optional)",
// //     type: "tel",
// //     placeholder: "Enter your phone number",
// //   },
// //   {
// //     name: "amount",
// //     label: "Donation Amount (₹)",
// //     type: "number",
// //     placeholder: "Enter donation amount",
// //   },
// // ];


// export interface CampaignFormFieldType {
//   name: "donorName" | "email" | "phone" | "amount";
//   label: string;
//   type: "text" | "email" | "tel" | "number";
//   placeholder: string;
// }

// export const campaignFormData: CampaignFormFieldType[] = [
//   {
//     name: "donorName",
//     label: "Full Name",
//     type: "text",
//     placeholder: "Enter your full name",
//   },
//   {
//     name: "email",
//     label: "Email Address",
//     type: "email",
//     placeholder: "Enter your email",
//   },
//   {
//     name: "phone",
//     label: "Phone Number (Optional)",
//     type: "tel",
//     placeholder: "Enter your phone number",
//   },
//   {
//     name: "amount",
//     label: "Donation Amount (₹)",
//     type: "number",
//     placeholder: "Enter donation amount",
//   },
// ];




import type { CampaignDonationInputType } from "../../types/interface/campaignDonation.interface";

export const CampaignDonationInputData: CampaignDonationInputType[] = [
  {
    name: "donorName",
    label: "Full Name",
    type: "text",
    placeholder: "Enter Your Full Name",
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    placeholder: "Enter Your Email",
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    placeholder: "Enter Your Phone Number",
  },
  {
    name: "amount",
    label: "Donation Amount",
    type: "number",
    placeholder: "Enter Donation Amount",
  },
  {
    name: "message",
    label: "Message",
    type: "text",
    placeholder: "Write a Message of Support",
  },
];