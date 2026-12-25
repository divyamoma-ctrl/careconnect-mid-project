export interface OpportunityApplication {
  $id: string;
    $createdAt: string;
  userId: string;
  opportunityId: string;
  name: string;
  email: string;
  phone: string;
  skills: string;
  availability: string;
  message: string;
  status: "pending" | "reviewed" | "accepted" | "rejected";
}

export interface OpportunityApplicationPayload {
  userId: string;
  opportunityId: string;
  name: string;
  email: string;
  phone: string;
  skills: string;
  availability: string;
  message: string;
}