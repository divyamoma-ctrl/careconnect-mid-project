export interface AdminUser {
  $id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  status: boolean;
}

export interface UserManagementState {
  isLoading: boolean;
  isError: string | null;
  adminUsers: AdminUser[];
  pagination: {
    totalItems: number;
    totalPages: number;
    page: number;
    limit: number;
  };
}