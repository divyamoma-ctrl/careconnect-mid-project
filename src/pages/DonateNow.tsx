





// import {
//   Box,
//   Step,
//   StepLabel,
//   Stepper,
//   Typography,
// } from "@mui/material";

// import DonationAmount from "../components/Donation/DonationAmount";
// import DonorDetails from "../components/Donation/DonorDetails";
// import DonationSummary from "../components/Donation/DonationSummary";

// import type {
//   DonorDetailsData,
// } from "../types/interface/donation.Interface";

// import { useAppDispatch, useAppSelector } from "../hooks/useRedux";

// import {

//   nextDonationStep,
//   previousDonationStep,
//   setDonationAmount,
//   setDonationFrequency,
//   setDonorDetails,
// } from "../store/slice/global.slice";

// const DonateNow = () => {
//   const dispatch = useAppDispatch();

//   // Get donation data from Redux
//   const {
//     donationStep,
//     donationAmount,
//     donationFrequency,
//     donorDetails,
//   } = useAppSelector((state) => state.global);

//   const { isAuthenticate } = useAppSelector(
//     (state) => state.auth
//   );


//   // Step names
//   const steps = ["Donation", "Your Details", "Review"];

//   // Step 1 -> Step 2
//   const handleAmountContinue = () => {
//     dispatch(nextDonationStep());
//   };

//   // Step 2 -> Step 3
//   const handleDonorContinue = (data: DonorDetailsData) => {
//     dispatch(setDonorDetails(data));
//     dispatch(nextDonationStep());
//   };

//   // Step 3: Confirm donation details
//   const handleConfirm = () => {
//     if (!donorDetails) return;

//     const donationData = {
//       amount: donationAmount,
//       frequency: donationFrequency,
//       donorDetails,
//     };

//     console.log("Donation Information:", donationData);

//     // Later:
//     // dispatch(createDonationThunk(...));
//   };

//   return (
//     <section className="min-h-screen bg-amber-50 px-4 py-8 sm:py-10">

//       <div className="mx-auto max-w-2xl">

//         {/* Page Heading */}
//         <div className="mb-8 text-center">

//           <Typography
//             variant="overline"
//             sx={{
//               color: "#B45309",
//               fontWeight: 600,
//               letterSpacing: 2,
//             }}
//           >
//             CARECONNECT
//           </Typography>

//           <Typography
//             variant="h3"
//             sx={{
//               fontFamily: "Fredoka",
//               fontWeight: 700,
//               color: "#171717",
//               fontSize: {
//                 xs: "1.8rem",
//                 sm: "2.5rem",
//               },
//             }}
//           >
//             Support a Brighter Future
//           </Typography>

//           <Typography color="text.secondary" sx={{ mt: 1 }}>
//             Every contribution makes a meaningful difference.
//           </Typography>

//         </div>

//         {/* Main Donation Container */}
//         <Box
//           sx={{
//             bgcolor: "#FFFFFF",
//             border: "1px solid #FDE68A",
//             borderRadius: 4,
//             p: {
//               xs: 2,
//               sm: 4,
//             },
//             boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
//           }}
//         >

//           {/* Horizontal Stepper */}
//           <Stepper
//             activeStep={donationStep}
//             alternativeLabel
//             sx={{
//               mb: 5,

//               "& .MuiStepLabel-label": {
//                 fontSize: {
//                   xs: "0.7rem",
//                   sm: "0.875rem",
//                 },
//                 fontWeight: 600,
//               },

//               "& .MuiStepIcon-root.Mui-active": {
//                 color: "#EAB308",
//               },

//               "& .MuiStepIcon-root.Mui-completed": {
//                 color: "#EAB308",
//               },
//             }}
//           >

//             {steps.map((label) => (
//               <Step key={label}>
//                 <StepLabel>{label}</StepLabel>
//               </Step>
//             ))}

//           </Stepper>

//           {/* STEP 1: Donation Amount */}
//           {donationStep === 0 && (
//             <DonationAmount
//               amount={donationAmount}
//               setAmount={(value) =>
//                 dispatch(setDonationAmount(value))
//               }
//               frequency={donationFrequency}
//               setFrequency={(value) =>
//                 dispatch(setDonationFrequency(value))
//               }
//               onContinue={handleAmountContinue}
//             />
//           )}

//           {/* STEP 2: Donor Details */}
//           {donationStep === 1 && (
//             <DonorDetails
//               initialData={donorDetails}
//               onContinue={handleDonorContinue}
//               onBack={() => dispatch(previousDonationStep())}
//             />
//           )}

//           {/* STEP 3: Donation Summary */}
//           {donationStep === 2 && donorDetails && (
//             <DonationSummary
//               donation={{
//                 amount: donationAmount,
//                 frequency: donationFrequency,
//               }}
//               donor={donorDetails}
//               onBack={() => dispatch(previousDonationStep())}
//               onConfirm={handleConfirm}
//             />
//           )}

//         </Box>

//         {/* Bottom Note */}
//         <Typography
//           variant="caption"
//           color="text.secondary"
//           sx={{
//             mt: 3,
//             textAlign: "center",
//             display: "block",
//           }}
//         >
//           Your generosity helps us create a better future for women and children.
//         </Typography>

//       </div>

//     </section>
//   );
// };

// export default DonateNow;





import { useState } from "react";

import {
  Box,
  Step,
  StepLabel,
  Stepper,
  Typography,
  Dialog,
  DialogContent,
  DialogActions,
  Button,
//  CircularProgress,
} from "@mui/material";

import { HeartHandshake, Heart } from "lucide-react";

import { useNavigate } from "react-router-dom";

import { toast } from "sonner";

import DonationAmount from "../components/Donation/DonationAmount";
import DonorDetails from "../components/Donation/DonorDetails";
import DonationSummary from "../components/Donation/DonationSummary";

import type {
  DonorDetailsData,
  DonationPayload,
} from "../types/interface/donation.Interface";

import { useAppDispatch, useAppSelector } from "../hooks/useRedux";

import {
  nextDonationStep,
  previousDonationStep,
  setDonationAmount,
  setDonationFrequency,
  setDonorDetails,
} from "../store/slice/global.slice";

import { createDonationThunk } from "../store/slice/donationCrud.slice";

const DonateNow = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [successOpen, setSuccessOpen] = useState(false);

  // Get donation data from Redux
  const {
    donationStep,
    donationAmount,
    donationFrequency,
    donorDetails,
  } = useAppSelector((state) => state.global);

  // Get authenticated user
  const { user } = useAppSelector((state) => state.auth);

  // Get donation loading state
  const { isLoading } = useAppSelector(
    (state) => state.donationCrud
  );

  // Step names
  const steps = ["Donation", "Your Details", "Review"];

  // Step 1 -> Step 2
  const handleAmountContinue = () => {
    dispatch(nextDonationStep());
  };

  // Step 2 -> Step 3
  const handleDonorContinue = (data: DonorDetailsData) => {
    dispatch(setDonorDetails(data));
    dispatch(nextDonationStep());
  };

  // Step 3: Save donation
  const handleConfirm = async () => {
    if (!donorDetails) {
      toast.error("Please provide your donor details.");
      return;
    }

    if (!user?.$id) {
      toast.error("Please login first to make a donation.");
      return;
    }

    const donationPayload: DonationPayload = {
      userId: user.$id,
      donorName: donorDetails.name,
      email: donorDetails.email,
      phone: donorDetails.mobile,
      city: donorDetails.city,
      state: donorDetails.state,
      pincode: donorDetails.pincode,
      country: donorDetails.country,
      panNumber: donorDetails.pan || undefined,
      amount: donationAmount,
      frequency: donationFrequency,
      isAnonymous: donorDetails.isAnonymous,
      paymentStatus: "pending",
    };

    try {
      const response = await dispatch(
        createDonationThunk(donationPayload)
      ).unwrap();

      toast.success(
        "Your donation details have been submitted successfully!"
      );

      console.log("Donation saved:", response.data);

      setSuccessOpen(true);

    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Unable to submit your donation. Please try again."
      );
    }
  };

  // Close thank-you popup
  const handleSuccessClose = () => {
    setSuccessOpen(false);
    navigate("/user-dashboard/donations");
  };

  return (
    <>
      <section className="min-h-screen bg-amber-50 px-4 py-8 sm:py-10">

        <div className="mx-auto max-w-2xl">

          {/* Page Heading */}
          <div className="mb-8 text-center">

            <Typography
              variant="overline"
              sx={{
                color: "#B45309",
                fontWeight: 600,
                letterSpacing: 2,
              }}
            >
              CARECONNECT
            </Typography>

            <Typography
              variant="h3"
              sx={{
                fontFamily: "Fredoka",
                fontWeight: 700,
                color: "#171717",
                fontSize: {
                  xs: "1.8rem",
                  sm: "2.5rem",
                },
              }}
            >
              Support a Brighter Future
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Every contribution makes a meaningful difference.
            </Typography>

          </div>

          {/* Main Donation Container */}
          <Box
            sx={{
              bgcolor: "#FFFFFF",
              border: "1px solid #FDE68A",
              borderRadius: 4,
              p: {
                xs: 2,
                sm: 4,
              },
              boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
            }}
          >

            {/* Horizontal Stepper */}
            <Stepper
              activeStep={donationStep}
              alternativeLabel
              sx={{
                mb: 5,

                "& .MuiStepLabel-label": {
                  fontSize: {
                    xs: "0.7rem",
                    sm: "0.875rem",
                  },
                  fontWeight: 600,
                },

                "& .MuiStepIcon-root.Mui-active": {
                  color: "#EAB308",
                },

                "& .MuiStepIcon-root.Mui-completed": {
                  color: "#EAB308",
                },
              }}
            >

              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}

            </Stepper>

            {/* STEP 1: Donation Amount */}
            {donationStep === 0 && (
              <DonationAmount
                amount={donationAmount}
                setAmount={(value) =>
                  dispatch(setDonationAmount(value))
                }
                frequency={donationFrequency}
                setFrequency={(value) =>
                  dispatch(setDonationFrequency(value))
                }
                onContinue={handleAmountContinue}
              />
            )}

            {/* STEP 2: Donor Details */}
            {donationStep === 1 && (
              <DonorDetails
                initialData={donorDetails}
                onContinue={handleDonorContinue}
                onBack={() => dispatch(previousDonationStep())}
              />
            )}

            {/* STEP 3: Donation Summary */}
            {donationStep === 2 && donorDetails && (
              <DonationSummary
                donation={{
                  amount: donationAmount,
                  frequency: donationFrequency,
                }}
                donor={donorDetails}
                onBack={() => dispatch(previousDonationStep())}
                onConfirm={handleConfirm}
                isLoading={isLoading}
              />
            )}

          </Box>

          {/* Bottom Note */}
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              mt: 3,
              textAlign: "center",
              display: "block",
            }}
          >
            Your generosity helps us create a better future for women and children.
          </Typography>

        </div>

      </section>

      {/* HEARTFELT THANK YOU POPUP */}
    <Dialog
  open={successOpen}
  onClose={handleSuccessClose}
  maxWidth="sm"
  fullWidth
  slotProps={{
    paper: {
      sx: {
        borderRadius: 4,
        textAlign: "center",
        p: {
          xs: 2,
          sm: 3,
        },
      },
    },
  }}
>
        <DialogContent>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mb: 2,
            }}
          >
            <Box
              sx={{
                bgcolor: "#FEF3C7",
                color: "#CA8A04",
                width: 80,
                height: 80,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <HeartHandshake size={42} />
            </Box>
          </Box>

          <Typography
            variant="h4"
            sx={{
              fontFamily: "Fredoka",
              fontWeight: 700,
              color: "#92400E",
              mb: 2,
            }}
          >
            Thank You for Your Generosity!
          </Typography>

          <Typography
            sx={{
              color: "#525252",
              lineHeight: 1.8,
              mb: 2,
            }}
          >
            Your kindness brings hope and creates brighter
            possibilities for women and children.
          </Typography>

          <Typography
            sx={{
              color: "#525252",
              lineHeight: 1.8,
              mb: 2,
            }}
          >
            Your donation details have been successfully
            submitted to CareConnect. Thank you for being
            a part of this beautiful journey.
          </Typography>

          <Typography
            sx={{
              color: "#92400E",
              fontWeight: 600,
              mt: 2,
            }}
          >
            With love and gratitude,
          </Typography>

          <Typography
            sx={{
              color: "#171717",
              fontWeight: 700,
              mt: 0.5,
            }}
          >
            Team CareConnect ❤️
          </Typography>

        </DialogContent>

        <DialogActions
          sx={{
            justifyContent: "center",
            pb: 2,
          }}
        >
          <Button
            onClick={handleSuccessClose}
            variant="contained"
            startIcon={<Heart size={17} />}
            sx={{
              bgcolor: "#FACC15",
              color: "#171717",
              fontWeight: 700,
              borderRadius: 3,
              px: 4,
              "&:hover": {
                bgcolor: "#EAB308",
              },
            }}
          >
            View My Donations
          </Button>
        </DialogActions>

      </Dialog>
    </>
  );
};

export default DonateNow;
