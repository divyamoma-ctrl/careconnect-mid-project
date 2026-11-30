
import type { CampaignInputType } from "../../types/interface/campaign.interface";

export const CampaignInputData: CampaignInputType[] = [
  {
    name: "title",
    label: "Campaign Title",
    type: "text",
    placeholder: "Enter Campaign Title",
  },
  {
    name: "description",
    label: "Campaign Description",
    type: "text",
    placeholder: "Enter Campaign Description",
  },
  {
    name: "category",
    label: "Category",
    type: "select",
    placeholder: "Select Campaign Category",
    options: [
      "Education",
      "Women",
      "Child Welfare",
      "Emergency",
      "Digital Literacy",
      "Child Wellbeing",
      "Legal Support",
      "Inclusive Care",
      "Medical Support",
    ],
  },
  {
    name: "targetAmount",
    label: "Target Amount",
    type: "number",
    placeholder: "Enter Target Amount",
  },
];
