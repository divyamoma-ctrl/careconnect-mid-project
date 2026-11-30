import type { Campaign } from "./campaign.interface";

export interface CampaignCrudState {
  isLoading: boolean;
  isError: string | null;
  campaigns: Campaign[];

  pagination: {
    totalItems: number;
    totalPages: number;
    page: number;
    limit: number;
  };
}