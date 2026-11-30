
export interface CampaignPayload {
  title: string;
  description: string;
  imageurl: File;
  category: string;
  status: string;
  targetAmount: number;
}

export interface Campaign {
  $id: string;
  $createdAt: string;
  $updatedAt: string;
  title: string;
  description: string;
  imageurl: string;
  category: string;
  status: string;
  targetAmount: number;
  raisedAmount: number;
}

export interface CampaignInputType {
  name: "title" | "description" | "targetAmount" | "category";
  label: string;
  type: string;
  placeholder: string;
  options?: string[];
}



// CampaignPayload represents the data submitted from the Admin form. imageurl is a File because we upload it to Appwrite Storage.


// Campaign represents the saved record returned by Appwrite. imageurl is a URL because we save the image URL in the table.


