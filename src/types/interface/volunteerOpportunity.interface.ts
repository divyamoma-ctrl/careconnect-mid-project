export interface RoleItem {
  $id: string;
  title: string;
  description: string;
  category: string;
  type: "volunteer" | "career";
  iconName: string;
  status: boolean;
  compensation: string;
}

export interface OpportunityState {
  isLoading: boolean;
  isError: string | null;
  opportunities: RoleItem[];
    selectedOpportunity: RoleItem | null;
  pagination: {
    totalItems: number;
    totalPages: number;
    page: number;
    limit: number;
  };
  stats: OpportunityStats;
isStatsLoading: boolean;
statsError: string | null;
}

export interface OpportunityPayload {
  title: string;
  description: string;
  category: string;
  type: "volunteer" | "career";
  iconName: string;
  compensation: string;
  status: boolean;
}


export interface OpportunityStats {
  totalOpportunities: number;
  activeOpportunities: number;
  volunteerOpportunities: number;
  careerOpportunities: number;
}