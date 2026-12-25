




import {
  Box,
  Button,
  Divider,
  Typography,
} from "@mui/material";

import type {
  DonationFormData,
  DonorDetailsData,
} from "../../types/interface/donation.Interface";

interface Props {
  donation: DonationFormData;
  donor: DonorDetailsData;
  onBack: () => void;
  onConfirm: () => void;
  isLoading: boolean;
}

const DonationSummary = ({
  donation,
  donor,
  onBack,
  onConfirm,
}: Props) => {

  const donorFields = [
    {
      label: "Donor Name",
      value: donor.isAnonymous ? "Anonymous" : donor.name,
    },
    {
      label: "Email Address",
      value: donor.email,
    },
    {
      label: "Mobile Number",
      value: donor.mobile,
    },
    {
      label: "City",
      value: donor.city,
    },
    {
      label: "State",
      value: donor.state,
    },
    {
      label: "PIN Code",
      value: donor.pincode,
    },
    {
      label: "Country",
      value: donor.country,
    },
    {
      label: "PAN Number",
      value: donor.pan || "Not provided",
    },
  ];

  return (
    <Box>
      {/* Heading */}
      <Typography
        variant="h5"
       
        color="text.primary"
        sx={{mb:1}}
      >
        Review Your Donation
      </Typography>

      <Typography color="text.secondary" sx={{mb:3}} >
        Please review your donation and personal details before continuing.
      </Typography>

      {/* Donation Amount Card */}
      <Box
        sx={{
          bgcolor: "#FEF3C7",
          borderRadius: 3,
          p: 3,
          mb: 3,
          textAlign: "center",
        }}
      >
        <Typography color="text.secondary" sx={{mb:1}}>
          Your Donation Amount
        </Typography>

        <Typography
          variant="h3"
        
          color="#171717"
        >
          ₹{donation.amount.toLocaleString("en-IN")}
        </Typography>

        <Typography color="text.secondary" sx={{mt:1}}>
          {donation.frequency === "once"
            ? "One-time donation"
            : "Monthly donation"}
        </Typography>
      </Box>

      {/* Donor Information */}
      <Typography
        variant="h6"
   
        sx={{mb:2}}
      >
        Donor Information
      </Typography>

      <Box>
        {donorFields.map((field) => (
          <Box
            key={field.label}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: 2,
              py: 1.5,
              borderBottom: "1px solid #E5E7EB",
            }}
          >
            <Typography
              color="text.secondary"
              variant="body2"
            >
              {field.label}
            </Typography>

         <Typography
  sx={{
    fontWeight: 600,
    overflowWrap: "anywhere",
    textAlign: "right",
  }}
  variant="body2"
>
  {field.value}
</Typography>
          </Box>
        ))}
      </Box>

      <Divider sx={{ my: 3 }} />

      {/* Anonymous Preference */}
      <Typography variant="body2" color="text.secondary">
        Donation Visibility:
        <Typography
          component="span"
          sx={{fontWeight:700,  ml:1 }}
          
          color="text.primary"
        
        >
          {donor.isAnonymous
            ? "Anonymous"
            : "Display donor name"}
        </Typography>
      </Typography>

      {/* Buttons */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: 2,
          mt: 4,
        }}
      >
        <Button
          type="button"
          variant="outlined"
          color="inherit"
          onClick={onBack}
        >
          Back
        </Button>

        <Button
          type="button"
          variant="contained"
          onClick={onConfirm}
          sx={{
            bgcolor: "#FACC15",
            color: "#171717",
            fontWeight: 700,
            "&:hover": {
              bgcolor: "#EAB308",
            },
          }}
        >
          Confirm Details
        </Button>
      </Box>
    </Box>
  );
};

export default DonationSummary;
