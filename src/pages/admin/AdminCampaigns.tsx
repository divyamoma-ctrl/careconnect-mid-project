// import { useState } from "react";

// import {
//   Box,
//   Button,
//   Dialog,
//   IconButton,

// } from "@mui/material";

// import { Plus, X } from "lucide-react";

// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";

// import { toast } from "sonner";

// import { useAppDispatch } from "../../hooks/useRedux";

// import { createCampaignThunk } from "../../store/slice/campaignCrud.slice";

// import {
//   campaignSchema,
//   type CampaignPayloadType,
// } from "../../services/validation/campaignDialog.validation";

// import CampaignDialogForm from "../../components/campains/CampaignDialogForm";
// import CampaignTable from "../../components/CampaignTable";

// const AdminCampaign = () => {
//   const dispatch = useAppDispatch();

//   const [openDialog, setOpenDialog] = useState(false);
//   const [imagePreview, setImagePreview] = useState("");

//   const {
//     register,
//     handleSubmit,
//     setValue,
//     reset,
//     formState: { errors, isSubmitting },
//   } = useForm<CampaignPayloadType>({
//     resolver: yupResolver(campaignSchema),
//     defaultValues: {
//       title: "",
//       description: "",
//       category: "",
//       targetAmount: 0,
//       status: "active",
//     },
//   });

//   // Open Dialog
//   const handleOpenDialog = () => {
//     setOpenDialog(true);
//   };

//   // Close Dialog
//   const handleCloseDialog = () => {
//     setOpenDialog(false);
//     reset();
//     setImagePreview("");
//   };

//   // Image Change
//   const handleImageChange = (
//     event: React.ChangeEvent<HTMLInputElement>,
//   ) => {
//     const file = event.target.files?.[0];

//     if (file) {
//       setValue("imageurl", file, { shouldValidate: true });
//       setImagePreview(URL.createObjectURL(file));
//     }
//   };

//   // Create Campaign
//   const onSubmit = async (data: CampaignPayloadType) => {
//     try {
//       const response = await dispatch(
//         createCampaignThunk(data),
//       ).unwrap();

//       toast.success(response.message);

//       handleCloseDialog();
//     } catch (error) {
//       toast.error(
//         typeof error === "string"
//           ? error
//           : "Failed to create campaign",
//       );
//     }
//   };

//   return (
//     <Box>

//      {/* Header */}
// <Box
//   sx={{
//     display: "flex",
//     justifyContent: "flex-end",
//     mb: 3,
//   }}
// >
//   <Button
//     variant="contained"
//     startIcon={<Plus size={18} />}
//     onClick={handleOpenDialog}
//     sx={{
//       borderRadius: 2,
//       textTransform: "none",
//       fontWeight: 600,
//     }}
//   >
//     Add Campaign
//   </Button>
// </Box>

//       {/* Campaign Table */}
//       <CampaignTable />

//       {/* Add Campaign Dialog */}
//       <Dialog
//         open={openDialog}
//         onClose={handleCloseDialog}
//         fullWidth
//         maxWidth="sm"
//       >
//         <Box
//           sx={{
//             display: "flex",
//             justifyContent: "flex-end",
//             px: 2,
//             pt: 1,
//           }}
//         >
//           <IconButton onClick={handleCloseDialog}>
//             <X size={20} />
//           </IconButton>
//         </Box>

//         <CampaignDialogForm
//           register={register}
//           errors={errors}
//           isSubmitting={isSubmitting}
//           onClose={handleCloseDialog}
//           onSubmit={handleSubmit(onSubmit)}
//           imagePreview={imagePreview}
//           onImageChange={handleImageChange}
//         />
//       </Dialog>
//     </Box>
//   );
// };

// export default AdminCampaign;

import { useState } from "react";

import {
  Box,
  Button,
  Card,
  Dialog,
  IconButton,
  Typography,
} from "@mui/material";

import {
  Plus,
  X,
  Megaphone,
  CheckCircle2,
  Flag,
  IndianRupee,
} from "lucide-react";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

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

  // Get Campaign Data From Redux
  const { campaigns, pagination } = useAppSelector(
    (state) => state.campaignCrud,
  );

  // Campaign Summary
  const totalCampaigns = pagination.totalItems;

  const activeCampaigns = campaigns.filter(
    (campaign) => campaign.status === "active",
  ).length;

  const completedCampaigns = campaigns.filter(
    (campaign) => campaign.status === "completed",
  ).length;

  const totalTargetAmount = campaigns.reduce(
    (total, campaign) => total + campaign.targetAmount,
    0,
  );

  const formatINR = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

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
  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      setValue("imageurl", file, { shouldValidate: true });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // Create Campaign
  const onSubmit = async (data: CampaignPayloadType) => {
    try {
      const response = await dispatch(createCampaignThunk(data)).unwrap();

      toast.success(response.message);

      handleCloseDialog();
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "Failed to create campaign",
      );
    }
  };

  return (
    <Box>
      {/* Campaign Summary */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 2,
          mb: 3,
        }}
      >
        {/* Total Campaigns */}
        <Card
          elevation={0}
          sx={{
            p: 2.5,
            borderRadius: 3,
            background: "linear-gradient(135deg, #FFF8E7 0%, #F5DFA8 100%)",
            border: "1px solid #F3E8B0",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ fontWeight: 600 }}
            >
              Total Campaigns
            </Typography>
            <Megaphone size={22} color="#A16207" />
          </Box>

          <Typography variant="h4" sx={{ fontWeight: 700 }} color="#171717">
            {totalCampaigns}
          </Typography>
        </Card>

        {/* Active Campaigns */}
        <Card
          elevation={0}
          sx={{
            p: 2.5,
            borderRadius: 3,
            background: "linear-gradient(135deg, #F0FDF4 0%, #BBF7D0 100%)",
            border: "1px solid #BBF7D0",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ fontWeight: 600 }}
            >
              Active Campaigns
            </Typography>
            <CheckCircle2 size={22} color="#15803D" />
          </Box>

          <Typography variant="h4" sx={{ fontWeight: 700 }} color="#171717">
            {activeCampaigns}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            On current page
          </Typography>
        </Card>

        {/* Completed Campaigns */}
        <Card
          elevation={0}
          sx={{
            p: 2.5,
            borderRadius: 3,
            background: "linear-gradient(135deg, #EFF6FF 0%, #BFDBFE 100%)",
            border: "1px solid #BFDBFE",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ fontWeight: 600 }}
            >
              Completed Campaigns
            </Typography>
            <Flag size={22} color="#2563EB" />
          </Box>

          <Typography variant="h4" sx={{ fontWeight: 700 }} color="#171717">
            {completedCampaigns}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            On current page
          </Typography>
        </Card>

        {/* Target Amount */}
        <Card
          elevation={0}
          sx={{
            p: 2.5,
            borderRadius: 3,
            background: "linear-gradient(135deg, #FFF4E8 0%, #EED2B8 100%)",
            border: "1px solid #EED2B8",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ fontWeight: 600 }}
            >
              Target Amount
            </Typography>
            <IndianRupee size={22} color="#9A3412" />
          </Box>

          <Typography
            variant="h4"
            color="#171717"
            sx={{ fontSize: { xs: "1.6rem", sm: "1.8rem", fontWeight: 700 } }}
          >
            {formatINR(totalTargetAmount)}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            On current page
          </Typography>
        </Card>
      </Box>

      {/* Add Campaign Button */}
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
            bgcolor: "#FACC15",
            color: "#171717",
            boxShadow: "none",
            "&:hover": {
              bgcolor: "#EAB308",
              boxShadow: "none",
            },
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
