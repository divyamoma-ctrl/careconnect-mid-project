import {
  Box,
  Button,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
  MenuItem,
  TextField,
} from "@mui/material";

import type { UseFormRegister, FieldErrors } from "react-hook-form";
import type { CampaignPayloadType } from "../../services/validation/campaignDialog.validation";
import { CampaignInputData } from "../../services/json/campaignDialogForm.json";
import DynamicInput from "../common/DynamicInput";

interface CampaignDialogFormProps {
  register: UseFormRegister<CampaignPayloadType>;
  errors: FieldErrors<CampaignPayloadType>;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  imagePreview: string;
  onImageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const CampaignDialogForm = ({
  register,
  errors,
  isSubmitting,
  onClose,
  onSubmit,
  imagePreview,
  onImageChange,
}: CampaignDialogFormProps) => {
  return (
    <Box component="form" onSubmit={onSubmit}>
      <DialogTitle>Create New Campaign</DialogTitle>

      <DialogContent>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            mt: 1,
          }}
        >
          {/* Dynamic Inputs */}
          {CampaignInputData.map((input) => (
            <DynamicInput
              key={input.name}
              label={input.label}
              type={input.type}
              placeholder={input.placeholder}
              register={register(input.name)}
              error={!!errors[input.name]}
              helperText={errors[input.name]?.message}
              multiline={input.name === "description"}
    rows={input.name === "description" ? 3 : undefined}
            />
          ))}

          {/* Campaign Status */}
          <TextField
            select
            fullWidth
            size="small"
            label="Campaign Status"
            defaultValue="active"
            {...register("status")}
            error={!!errors.status}
            helperText={errors.status?.message}
          >
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
            <MenuItem value="completed">Completed</MenuItem>
          </TextField>

          {/* Campaign Image */}
          <Box>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              Campaign Image
            </Typography>

            <Button
              variant="outlined"
              component="label"
              sx={{ textTransform: "none" }}
            >
              Upload Image
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={onImageChange}
              />
            </Button>

            {errors.imageurl && (
              <Typography
                color="error"
                variant="caption"
                sx={{ display: "block" }}
              >
                {errors.imageurl.message}
              </Typography>
            )}

            {imagePreview && (
              <Box
                component="img"
                src={imagePreview}
                alt="Campaign Preview"
                sx={{
                  width: "100%",
                  maxWidth: 250,
                  height: 150,
                  objectFit: "cover",
                  borderRadius: 2,
                  mt: 2,
                }}
              />
            )}
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          onClick={onClose}
          color="inherit"
          sx={{ textTransform: "none" }}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          variant="contained"
          disabled={isSubmitting}
          sx={{ textTransform: "none" }}
        >
          {isSubmitting ? "Creating..." : "Create Campaign"}
        </Button>
      </DialogActions>
    </Box>
  );
};

export default CampaignDialogForm;
