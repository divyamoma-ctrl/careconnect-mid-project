import { useState } from "react";

import {
  Box,
  Button,
  Dialog,
  IconButton,

} from "@mui/material";

import { Plus, X } from "lucide-react";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { toast } from "sonner";

import { useAppDispatch } from "../../hooks/useRedux";

import { createCampaignThunk } from "../../store/slice/campaignCrud.slice";

import {
  campaignSchema,
  type CampaignPayloadType,
} from "../../services/validation/campaignDialog.validation";


import CampaignDialogForm from "../../components/campains/CampaignDialogForm";
import CampaignTable from "../../components/CampaignTable";

const AdminCampaign = () => {
  const dispatch = useAppDispatch();

  const [openDialog, setOpenDialog] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CampaignPayloadType>({
    resolver: yupResolver(campaignSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      targetAmount: 0,
      status: "active",
    },
  });

  // Open Dialog
  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  // Close Dialog
  const handleCloseDialog = () => {
    setOpenDialog(false);
    reset();
    setImagePreview("");
  };

  // Image Change
  const handleImageChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    if (file) {
      setValue("imageurl", file, { shouldValidate: true });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // Create Campaign
  const onSubmit = async (data: CampaignPayloadType) => {
    try {
      const response = await dispatch(
        createCampaignThunk(data),
      ).unwrap();

      toast.success(response.message);

      handleCloseDialog();
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Failed to create campaign",
      );
    }
  };

  return (
    <Box>
  
     {/* Header */}
<Box
  sx={{
    display: "flex",
    justifyContent: "flex-end",
    mb: 3,
  }}
>
  <Button
    variant="contained"
    startIcon={<Plus size={18} />}
    onClick={handleOpenDialog}
    sx={{
      borderRadius: 2,
      textTransform: "none",
      fontWeight: 600,
    }}
  >
    Add Campaign
  </Button>
</Box>

      {/* Campaign Table */}
      <CampaignTable />

      {/* Add Campaign Dialog */}
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        fullWidth
        maxWidth="sm"
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            px: 2,
            pt: 1,
          }}
        >
          <IconButton onClick={handleCloseDialog}>
            <X size={20} />
          </IconButton>
        </Box>

        <CampaignDialogForm
          register={register}
          errors={errors}
          isSubmitting={isSubmitting}
          onClose={handleCloseDialog}
          onSubmit={handleSubmit(onSubmit)}
          imagePreview={imagePreview}
          onImageChange={handleImageChange}
        />
      </Dialog>
    </Box>
  );
};

export default AdminCampaign;