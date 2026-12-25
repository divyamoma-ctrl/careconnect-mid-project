
import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  Box,
  Container,
  Grid,
  Button,
  Typography,
  CircularProgress,
} from "@mui/material";

import { ArrowLeft } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../hooks/useRedux";

import { getOpportunityByIdThunk } from "../store/slice/opportunityCrud.slice";

import OpportunityApplicationDetails from "../components/volunteer/OpportunityApplicationDetails";
import VolunteerApplicationForm from "../components/volunteer/VolunteerApplicationForm";

const VolunteerApplicationPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  const { selectedOpportunity, isLoading, isError } = useAppSelector(
    (state) => state.opportunityCrud
  );

  // FETCH SELECTED OPPORTUNITY

  useEffect(() => {
    if (id) {
      dispatch(getOpportunityByIdThunk(id));
    }
  }, [id, dispatch]);

  // LOADING

  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "60vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  // OPPORTUNITY NOT FOUND

  if (isError || !selectedOpportunity || selectedOpportunity.$id !== id) {
    return (
      <Container sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h5" sx={{ mb: 2 }}>
          Volunteer opportunity not found
        </Typography>

        <Button onClick={() => navigate("/volunteer")}>
          Back to Volunteer Page
        </Button>
      </Container>
    );
  }

  return (
    <Box
      sx={{
        py: { xs: 2, md: 3 },
        bgcolor: "#FFFEF7",
        minHeight: "100vh",
      }}
    >
      <Container maxWidth="lg">

        {/* Back Button */}

        <Button
          startIcon={<ArrowLeft size={18} />}
          onClick={() => navigate("/volunteer")}
          sx={{
            mb: 1,
            color: "#92400E",
            textTransform: "none",
            fontWeight: 600,
          }}
        >
          Back to Volunteer Opportunities
        </Button>

        {/* Page Heading */}

        <Box
          sx={{
            textAlign: "left",
            mb: 1,
          }}
        >
          <Typography
            variant="h4"
            component="span"
            sx={{
              fontWeight: 700,
              color: "#292524",
              display: "inline",
              textAlign: "left",
              mr: 1,
            }}
          >
            Apply for a Volunteer Role
          </Typography>
        </Box>

        {/* Application Content */}

        <Grid
          container
          columnSpacing={3}
          rowSpacing={0}
          sx={{
            mt: 0,
            alignItems: "flex-start",
          }}
        >
          <Grid size={{ xs: 12, md: 5 }}>
            <OpportunityApplicationDetails
              role={selectedOpportunity}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <VolunteerApplicationForm />
          </Grid>
        </Grid>

      </Container>
    </Box>
  );
};

export default VolunteerApplicationPage;
