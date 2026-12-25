



export type DonationFrequency = "once" | "monthly" ;

export type DonationPaymentStatus =
  | "pending"
  | "success"
  | "failed";

// Step 1: Donation Amount
export interface DonationFormData {
  amount: number;
  frequency: DonationFrequency;
}

// Step 2: Donor Details
export interface DonorDetailsData {
  name: string;
  email: string;
  mobile: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
pan?: string | null;
  isAnonymous: boolean;
}

// Complete Donation Data for Appwrite
export interface DonationPayload {
  userId: string | null;
  donorName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  panNumber?: string;
  amount: number;
  frequency: DonationFrequency;
  isAnonymous: boolean;
  paymentStatus: DonationPaymentStatus;
}

// Donation record received from Appwrite
export interface DonationItem {
  $id: string;
  $createdAt: string;
  $updatedAt: string;

  userId: string | null;
  donorName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  panNumber?: string;
  amount: number;
  frequency: DonationFrequency;
  isAnonymous: boolean;
  paymentStatus: DonationPaymentStatus;
}

// Predefined Donation Amounts
export const donationAmounts: number[] = [
  500,
  1000,
  2000,
  5000,
];




export interface UpdateDonationStatusPayload {
  id: string;
  paymentStatus: DonationPaymentStatus;
}

export interface DonationState {
  isLoading: boolean;
  isError: string | null;
  donationRecords: DonationItem[];
  userDonationRecords: DonationItem[];
  pagination: {
    totalItems: number;
    totalPages: number;
    page: number;
    limit: number;
  };
  userPagination: {
    totalItems: number;
    totalPages: number;
    page: number;
    limit: number;
  };
}
