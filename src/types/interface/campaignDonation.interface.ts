export interface CampaignDonationPayload {
  donorName: string;
  email: string;
  phone: string;
  amount: number;
  message: string;
}

export interface CampaignDonationInputType {
  name: keyof CampaignDonationPayload;
  label: string;
  type: string;
  placeholder: string;
}