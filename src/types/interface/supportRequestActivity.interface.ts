
import type { SupportRequest } from "./supportRequest.interface";

export interface SupportRequestActivity {
  $id: string;
  $createdAt: string;

  requestId: string;
  userId: string;
  status: SupportRequest["status"];
  message: string;
  updatedBy: string;
}

export interface SupportRequestActivityPayload {
  requestId: string;
  userId: string;
  status: SupportRequest["status"];
  message: string;
  updatedBy: string;
}
