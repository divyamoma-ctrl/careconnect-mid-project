
export interface SupportRequest {
  $id: string;
  $createdAt: string;
  $updatedAt: string;

  // Requester Information
  userId: string;
  requestFor: "self" | "other";

  // Beneficiary Information
  beneficiaryName: string | null;
  beneficiaryPhone: string | null;

  // Support Information
  supportType: "women" | "child";
  category: string;
  subject: string;
  message: string;
  location: string | null;

  // Case Management
  priority: "low" | "medium" | "high" | "critical";

  status:
    | "submitted"
    | "under_review"
      | "information_required"
    | "approved"
    | "assigned"
    | "in_progress"
    | "on_hold"
    | "resolved"
    | "closed"
    | "rejected"
    | "reopened";

  // Volunteer Assignment
  assignedVolunteerId: string | null;
  assignedBy: string | null;

  // Admin Notes
  adminNotes: string | null;
  resolutionNotes: string | null;

  publicUpdate: string | null;

  attachments: SupportRequestAttachment[];
  relationship: string | null;
}

// CREATE SUPPORT REQUEST
export interface SupportRequestPayload {
  userId: string;
  requestFor: "self" | "other";

  beneficiaryName: string | null;
  beneficiaryPhone: string | null;

  supportType: "women" | "child";
  category: string;
  subject: string;
  message: string;
  location: string | null;

  // publicUpdate?: string | null;
    attachments?: SupportRequestAttachment[];
    relationship: string | null;
}

// UPDATE SUPPORT REQUEST
export interface UpdateSupportRequestPayload {
  priority?: "low" | "medium" | "high" | "critical";
  status?: SupportRequest["status"];

  assignedVolunteerId?: string | null;
  assignedBy?: string | null;

  adminNotes?: string | null;
  resolutionNotes?: string | null;
    publicUpdate?: string | null;
      attachments?: SupportRequestAttachment[];
}


export interface SupportRequestsResult {
  requests: SupportRequest[];
  total: number;
}


export interface SupportRequestAttachment {
  fileId: string;
  fileName: string;
  mimeType: string;
  size: number;
}