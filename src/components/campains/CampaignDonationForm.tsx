
import {
  Box,
  Button,
  Typography,
} from "@mui/material";

import { Heart } from "lucide-react";

import type {
  UseFormRegister,
  FieldErrors,
} from "react-hook-form";

import type {
  CampaignDonationPayload,
} from "../../types/interface/campaignDonation.interface";

import {
  CampaignDonationInputData,
} from "../../services/json/campaignDonationForm.json";

import DynamicInput from "../common/DynamicInput";

interface CampaignDonationFormProps {
  register: UseFormRegister<CampaignDonationPayload>;
  errors: FieldErrors<CampaignDonationPayload>;
  isSubmitting: boolean;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

const CampaignDonationForm = ({
  register,
  errors,
  isSubmitting,
  onSubmit,
}: CampaignDonationFormProps) => {
  return (
    <Box
      sx={{
        overflow: "hidden",
        border: "1px solid #FDE68A",
        borderRadius: 3,
        bgcolor: "white",
        boxShadow: "0 8px 25px rgba(120, 53, 15, 0.08)",
      }}
    >
      {/* Form Header */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #111827, #292524)",
          px: 3,
          py: 3.5,
          color: "white",
        }}
      >
        <Box
          sx={{
            mb: 2,
            width: 48,
            height: 48,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 2,
            bgcolor: "#FBBF24",
            color: "#111827",
          }}
        >
          <Heart size={25} fill="currentColor" />
        </Box>

        <Typography variant="h5" sx={{fontWeight:800, color: "white"}}>
          Support This Campaign
        </Typography>

        <Typography
          variant="body2"
          sx={{ mt: 1, color: "#D1D5DB", lineHeight: 1.7 }}
        >
          Your kindness can help create a brighter tomorrow.
        </Typography>
      </Box>

      {/* Donation Form */}
      <Box
        component="form"
        onSubmit={onSubmit}
        noValidate
        sx={{
          p: 3,
          display: "flex",
          flexDirection: "column",
          gap: 2.5,
        }}
      >
        {/* Dynamic Input Fields */}
        {CampaignDonationInputData.map((field) => (
          <DynamicInput
            key={field.name}
            label={field.label}
            type={field.type}
            placeholder={field.placeholder}
            register={register(
              field.name,
              field.name === "amount"
                ? { valueAsNumber: true }
                : {}
            )}
            error={!!errors[field.name]}
            helperText={errors[field.name]?.message}
            multiline={field.name === "message"}
            rows={field.name === "message" ? 3 : undefined}
          />
        ))}

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isSubmitting}
          fullWidth
          startIcon={<Heart size={19} />}
          sx={{
            py: 1.5,
            borderRadius: 2,
            fontWeight: 800,
            fontSize: "15px",
            textTransform: "none",
            color: "#111827",
            background: "linear-gradient(90deg, #FBBF24, #FDE047)",

            "&:hover": {
              background: "linear-gradient(90deg, #F59E0B, #FACC15)",
            },

            "&.Mui-disabled": {
              opacity: 0.6,
              color: "#111827",
            },
          }}
        >
          {isSubmitting
            ? "Submitting..."
            : "Continue with Donation"}
        </Button>

        <Typography
          variant="caption"
          sx={{textAlign:"center"}}
          color="text.secondary"
        >
          Your contribution can help make a meaningful difference.
        </Typography>
      </Box>
    </Box>
  );
};

export default CampaignDonationForm;
