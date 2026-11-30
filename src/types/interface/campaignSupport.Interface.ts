
export interface CampaignSupportPayload {
  campaignId: string;
  donorName: string;
  email: string;
  phone: string;
  amount: number;
  message?: string;
}

export interface CampaignSupport {
  $id: string;
  $createdAt: string;
  $updatedAt: string;
  campaignId: string;
  userId:string | null;
  donorName: string;
  email: string;
  phone: string;
  amount: number;
  message: string;
  paymentStatus: "pending" | "success" | "failed";
}

export interface UpdateCampaignSupportStatusPayload {
  id: string;
  paymentStatus: "pending" | "success" | "failed";
}

export interface CampaignSupportState {
  isLoading: boolean;
  isError: string | null;
  campaignSupportRecords: CampaignSupport[];
  pagination: {
    totalItems: number;
    totalPages: number;
    page: number;
    limit: number;
  };
}
