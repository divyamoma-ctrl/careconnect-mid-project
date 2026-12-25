import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  IconButton,
  Typography,
} from "@mui/material";

import { Plus, X } from "lucide-react";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  createOpportunityThunk,
  getOpportunityStatsThunk,
  updateOpportunityThunk,
} from "../../store/slice/opportunityCrud.slice";

import { opportunitySchema } from "../../services/validation/opportunity.validation";

import type {
  OpportunityPayload,
  RoleItem,
} from "../../types/interface/volunteerOpportunity.interface";

import OpportunityDialogForm from "../../components/volunteer/OpprtunityDialogForm";
import OpportunityTable from "../../components/volunteer/OpportunityTable";

const AdminOpportunities = () => {
  const dispatch = useAppDispatch();

  const { isLoading, stats, isStatsLoading } = useAppSelector(
    (state) => state.opportunityCrud,
  );
  const [openDialog, setOpenDialog] = useState(false);

  const [selectedOpportunity, setSelectedOpportunity] =
    useState<RoleItem | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<OpportunityPayload>({
    resolver: yupResolver(opportunitySchema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      type: "volunteer",
      iconName: "",
      compensation: "",
      status: true,
    },
  });
  useEffect(() => {
    dispatch(getOpportunityStatsThunk());
  }, [dispatch]);

  // CLOSE DIALOG
  const handleClose = () => {
    setOpenDialog(false);
    setSelectedOpportunity(null);
    reset();
  };

  // OPEN CREATE FORM
  const handleCreate = () => {
    setSelectedOpportunity(null);

    reset({
      title: "",
      description: "",
      category: "",
      type: "volunteer",
      iconName: "",
      compensation: "",
      status: true,
    });

    setOpenDialog(true);
  };

  // OPEN EDIT FORM
  const handleEdit = (opportunity: RoleItem) => {
    setSelectedOpportunity(opportunity);

    reset({
      title: opportunity.title,
      description: opportunity.description,
      category: opportunity.category,
      type: opportunity.type,
      iconName: opportunity.iconName,
      compensation: opportunity.compensation,
      status: opportunity.status,
    });

    setOpenDialog(true);
  };

  // CREATE OR UPDATE
  // const onSubmit = async (data: OpportunityPayload) => {
  //   try {
  //     if (selectedOpportunity) {
  //       await dispatch(
  //         updateOpportunityThunk({
  //           rowId: selectedOpportunity.$id,
  //           data,
  //         })
  //       ).unwrap();

  //       toast.success("Opportunity updated successfully!");
  //     } else {
  //       await dispatch(
  //         createOpportunityThunk(data)
  //       ).unwrap();

  //       toast.success("Opportunity created successfully!");
  //     }

  //     handleClose();
  //   } catch (error) {
  //     toast.error(
  //       typeof error === "object" && error !== null && "message" in error
  //         ? String(error.message)
  //         : "Something went wrong"
  //     );
  //   }
  // };

  // CREATE OR UPDATE
  const onSubmit = async (data: OpportunityPayload) => {
    try {
      if (selectedOpportunity) {
        await dispatch(
          updateOpportunityThunk({
            rowId: selectedOpportunity.$id,
            data,
          }),
        ).unwrap();

        toast.success("Opportunity updated successfully!");
      } else {
        await dispatch(createOpportunityThunk(data)).unwrap();

        toast.success("Opportunity created successfully!");
      }

      // REFRESH OPPORTUNITY STATISTICS
      dispatch(getOpportunityStatsThunk());

      handleClose();
    } catch (error) {
      toast.error(
        typeof error === "object" && error !== null && "message" in error
          ? String(error.message)
          : "Something went wrong",
      );
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* OPPORTUNITY SUMMARY CARDS */}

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
        {[
          {
            title: "Total Opportunities",
            value: stats.totalOpportunities,
            color: "#FFF8E1",
            iconColor: "#B77900",
          },
          {
            title: "Active Opportunities",
            value: stats.activeOpportunities,
            color: "#EAF7EE",
            iconColor: "#15803D",
          },
          {
            title: "Volunteer Roles",
            value: stats.volunteerOpportunities,
            color: "#EAF2FF",
            iconColor: "#2563EB",
          },
          {
            title: "Career Opportunities",
            value: stats.careerOpportunities,
            color: "#FFF0E6",
            iconColor: "#C45B27",
          },
        ].map((item) => (
          <Card
            key={item.title}
            sx={{
              borderRadius: 3,
              backgroundColor: item.color,
              boxShadow: "none",
            }}
          >
            <CardContent>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {item.title}
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  color: "#171717",
                }}
              >
                {isStatsLoading ? "..." : item.value}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
      {/* HEADER */}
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
          onClick={handleCreate}
        >
          Add Opportunity
        </Button>
      </Box>

      {/* OPPORTUNITY TABLE */}
      <OpportunityTable onEdit={handleEdit} />

      {/* CREATE / EDIT DIALOG */}
      <Dialog open={openDialog} onClose={handleClose} fullWidth maxWidth="sm">
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            p: 1,
          }}
        >
          <IconButton onClick={handleClose}>
            <X size={20} />
          </IconButton>
        </Box>

        <OpportunityDialogForm
          register={register}
          control={control}
          errors={errors}
          onClose={handleClose}
          onSubmit={handleSubmit(onSubmit)}
          isLoading={isLoading}
          isEdit={!!selectedOpportunity}
        />
      </Dialog>
    </Box>
  );
};

export default AdminOpportunities;
