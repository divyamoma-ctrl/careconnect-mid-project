// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";

// import {
//   ArrowLeft,
//   Heart,
//   ShieldCheck,
//   HandHeart,
// } from "lucide-react";

// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { toast } from "sonner";

// import { useAppDispatch, useAppSelector } from "../hooks/useRedux";

// import { getCampaignsThunk } from "../store/slice/campaignCrud.slice";

// import {
//   handleOpenAuthDialog,
//   handleAuthModeChange,
// } from "../store/slice/auth.slice";

// import {
//   campaignDonationSchema,
//   type DonationFormData,
// } from "../services/validation/campaignDonationSchema";

// import CampaignDonationForm from "../components/campains/CampaignDonationForm";

// import type { CampaignDonationPayload } from "../types/interface/campaignDonation.interface";

// import { createCampaignSupportFns } from "../services/helper/api-functions/campaignSupport.function";

// const CampaignDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const dispatch = useAppDispatch();

//   const { campaigns, isLoading } = useAppSelector(
//     (state) => state.campaignCrud
//   );

//   const { isAuthenticate, user } = useAppSelector(
//     (state) => state.auth
//   );

//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isSaved, setIsSaved] = useState(false);

//   // Fetch campaigns from Appwrite
//   useEffect(() => {
//     dispatch(
//       getCampaignsThunk({
//         page: 1,
//         limit: 10,
//       })
//     );
//   }, [dispatch]);

//   // Find selected campaign using URL ID
//   const campaign = campaigns.find((item) => item.$id === id);

//   // React Hook Form
//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm<DonationFormData>({
//     resolver: yupResolver(campaignDonationSchema),
//     defaultValues: {
//       donorName: "",
//       email: "",
//       phone: "",
//       amount: undefined,
//       message: "",
//     },
//   });


//   useEffect(() => {
//     if (user) {
//       reset({
//         donorName: user.name || "",
//         email: user.email || "",
//         phone: user.phone || "",
//         amount: undefined,
//         message: "",
//       });
//     }
//   }, [user, reset]); 

//   // Toggle Save / Favorite Handler
//   const handleToggleSave = () => {
//     setIsSaved((prev) => {
//       const nextState = !prev;

//       toast.success(
//         nextState
//           ? "Campaign saved to your favorites!"
//           : "Campaign removed from favorites."
//       );

//       return nextState;
//     });
//   };

//   // Handle donation submission after authentication
//   const onSubmit = async (data: CampaignDonationPayload) => {
//     try {
//       setIsSubmitting(true);

//       const supportPayload = {
//         campaignId: campaign!.$id,
//         donorName: data.donorName,
//         email: data.email,
//         phone: data.phone,
//         amount: data.amount,
//         message: data.message || "",
//       };

//       const response = await createCampaignSupportFns(
//         supportPayload
//       );

//       console.log("Campaign donation support response:", response);

//       if (response.success) {
//         toast.success(response.message);
//         reset();
//       } else {
//         toast.error(
//           response.message || "Submission Failed"
//         );
//       }
//     } catch (error) {
//       console.error("Campaign Support Error:", error);
//       toast.error("Something went wrong. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   // Check authentication before form validation
//   const handleDonationFormSubmit = (
//     event: React.FormEvent<HTMLFormElement>
//   ) => {
//     if (!isAuthenticate) {
//       event.preventDefault();
//       toast.info("To support this campaign, please login first.");


//       dispatch(handleAuthModeChange("LOGIN"));
//       dispatch(handleOpenAuthDialog());

//       return;
//     }

//     handleSubmit(onSubmit)(event);
//   };

//   // Loading State
//   if (isLoading) {
//     return (
//       <section className="flex min-h-[60vh] items-center justify-center bg-amber-50/60 px-4">
//         <p className="text-sm font-medium text-gray-600">
//           Loading campaign details...
//         </p>
//       </section>
//     );
//   }

//   // Handle Invalid Campaign ID
//   if (!campaign) {
//     return (
//       <section className="flex min-h-[60vh] flex-col items-center justify-center bg-amber-50 px-4 text-center">
//         <Heart className="mb-4 h-12 w-12 text-amber-500" />

//         <h2 className="text-2xl font-bold text-gray-950">
//           Campaign Not Found
//         </h2>

//         <p className="mt-2 text-gray-600">
//           The campaign you are looking for does not exist.
//         </p>

//         <button
//           type="button"
//           onClick={() => navigate("/campaigns")}
//           className="mt-6 rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white transition hover:bg-gray-700"
//         >
//           Back to Campaigns
//         </button>
//       </section>
//     );
//   }

//   return (
//     <section className="min-h-screen bg-amber-50/60 px-4 py-10 sm:px-6 lg:px-10">
//       <div className="mx-auto max-w-7xl">

//         {/* Back Button */}
//         <button
//           type="button"
//           onClick={() => navigate("/campaigns")}
//           className="mb-8 inline-flex items-center gap-2 font-medium text-gray-700 transition hover:text-amber-700"
//         >
//           <ArrowLeft size={18} />
//           Back to Campaigns
//         </button>

//         <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-5">

//           {/* Campaign Information */}
//           <div className="space-y-6 lg:col-span-3">

//             <div className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm">

//               {/* Image & Heart Save Action */}
//               <div className="relative">
//                 <img
//                   src={campaign.imageurl}
//                   alt={campaign.title}
//                   className="h-64 w-full object-cover sm:h-80"
//                 />

//                 <span className="absolute left-5 top-5 rounded-full bg-amber-400 px-4 py-2 text-sm font-bold text-gray-950 shadow-sm">
//                   {campaign.category}
//                 </span>

//                 {/* Save Button */}
//                 <button
//                   type="button"
//                   aria-label={
//                     isSaved ? "Remove from saved" : "Save campaign"
//                   }
//                   onClick={handleToggleSave}
//                   className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur-sm transition hover:scale-110 hover:bg-white"
//                 >
//                   <Heart
//                     className={`h-5 w-5 transition-colors ${
//                       isSaved
//                         ? "fill-red-500 text-red-500"
//                         : "text-slate-600"
//                     }`}
//                   />
//                 </button>
//               </div>

//               <div className="p-6 sm:p-8">
//                 <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-700">
//                   Be the reason for change
//                 </p>

//                 <h1 className="text-3xl font-extrabold leading-tight text-gray-950 sm:text-4xl">
//                   {campaign.title}
//                 </h1>

//                 <p className="mt-5 leading-7 text-gray-600">
//                   {campaign.description}
//                 </p>

//                 {/* Fundraising Target */}
//                 <div className="mt-7 rounded-xl bg-linear-to-r from-amber-100 via-yellow-50 to-white p-5">
//                   <div className="flex items-center gap-3">
//                     <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 text-gray-950">
//                       <HandHeart size={23} />
//                     </div>

//                     <div>
//                       <p className="text-sm text-gray-600">
//                         Campaign fundraising target
//                       </p>

//                       <p className="text-2xl font-extrabold text-gray-950">
//                         ₹
//                         {Number(
//                           campaign.targetAmount
//                         ).toLocaleString("en-IN")}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Why Your Donation Matters */}
//             <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
//               <h2 className="text-xl font-bold text-gray-950">
//                 Your Support Makes a Difference
//               </h2>

//               <p className="mt-3 leading-7 text-gray-600">
//                 Every contribution helps CareConnect support women,
//                 protect children, and create opportunities for a
//                 better future. Together, we can turn compassion
//                 into meaningful action.
//               </p>

//               <div className="mt-5 flex items-start gap-3">
//                 <ShieldCheck
//                   size={22}
//                   className="mt-1 shrink-0 text-amber-600"
//                 />

//                 <div>
//                   <h3 className="font-semibold text-gray-900">
//                     Give with confidence
//                   </h3>

//                   <p className="mt-1 text-sm leading-6 text-gray-600">
//                     Please verify your details before submitting
//                     your donation information.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Donation Form */}
//           <div className="lg:col-span-2">
//             <CampaignDonationForm
//               register={register}
//               errors={errors}
//               isSubmitting={isSubmitting}
//               onSubmit={handleDonationFormSubmit}
//             />
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// };

// export default CampaignDetails;





// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";

// import {
//   ArrowLeft,
//   Heart,
//   ShieldCheck,
//   HandHeart,
// } from "lucide-react";

// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { toast } from "sonner";

// import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
// import useProtectedAction from "../hooks/useProtectedAction";

// import { getCampaignsThunk } from "../store/slice/campaignCrud.slice";

// import {
//   campaignDonationSchema,
//   type DonationFormData,
// } from "../services/validation/campaignDonationSchema";

// import CampaignDonationForm from "../components/campains/CampaignDonationForm";

// import type { CampaignDonationPayload } from "../types/interface/campaignDonation.interface";

// import { createCampaignSupportFns } from "../services/helper/api-functions/campaignSupport.function";

// const CampaignDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const dispatch = useAppDispatch();

//   // Reusable authentication check
//   const checkAuthentication = useProtectedAction();

//   const { campaigns, isLoading } = useAppSelector(
//     (state) => state.campaignCrud
//   );

//   const { user } = useAppSelector(
//     (state) => state.auth
//   );

//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isSaved, setIsSaved] = useState(false);

//   // Fetch campaigns from Appwrite
//   useEffect(() => {
//     dispatch(
//       getCampaignsThunk({
//         page: 1,
//         limit: 10,
//       })
//     );
//   }, [dispatch]);

//   // Find selected campaign using URL ID
//   const campaign = campaigns.find((item) => item.$id === id);

//   // React Hook Form
//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm<DonationFormData>({
//     resolver: yupResolver(campaignDonationSchema),
//     defaultValues: {
//       donorName: "",
//       email: "",
//       phone: "",
//       amount: undefined,
//       message: "",
//     },
//   });

//   // Auto-fill donor details for logged-in users
//   useEffect(() => {
//     if (user) {
//       reset({
//         donorName: user.name || "",
//         email: user.email || "",
//         phone: user.phone || "",
//         amount: undefined,
//         message: "",
//       });
//     }
//   }, [user, reset]);

//   // Toggle Save / Favorite Handler
//   const handleToggleSave = () => {
//     setIsSaved((prev) => {
//       const nextState = !prev;

//       toast.success(
//         nextState
//           ? "Campaign saved to your favorites!"
//           : "Campaign removed from favorites."
//       );

//       return nextState;
//     });
//   };

//   // Handle donation submission
//   const onSubmit = async (data: CampaignDonationPayload) => {
//     try {
//       setIsSubmitting(true);

//       const supportPayload = {
//         campaignId: campaign!.$id,
//         donorName: data.donorName,
//         email: data.email,
//         phone: data.phone,
//         amount: data.amount,
//         message: data.message || "",
//       };

//       const response = await createCampaignSupportFns(
//         supportPayload
//       );

//       console.log("Campaign donation support response:", response);

//       if (response.success) {
//         toast.success(response.message);
//         reset();
//       } else {
//         toast.error(
//           response.message || "Submission Failed"
//         );
//       }
//     } catch (error) {
//       console.error("Campaign Support Error:", error);
//       toast.error("Something went wrong. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   // ====================== Check authentication before form validation ==========
//   const handleDonationFormSubmit = (
//     event: React.FormEvent<HTMLFormElement>
//   ) => {
//     if (!checkAuthentication()) {
//       event.preventDefault();
//       toast.info("To support this campaign, please login first.");
//       return;
//     }

//     handleSubmit(onSubmit)(event);
//   };

//   // Loading State
//   if (isLoading) {
//     return (
//       <section className="flex min-h-[60vh] items-center justify-center bg-amber-50/60 px-4">
//         <p className="text-sm font-medium text-gray-600">
//           Loading campaign details...
//         </p>
//       </section>
//     );
//   }

//   // Handle Invalid Campaign ID
//   if (!campaign) {
//     return (
//       <section className="flex min-h-[60vh] flex-col items-center justify-center bg-amber-50 px-4 text-center">
//         <Heart className="mb-4 h-12 w-12 text-amber-500" />

//         <h2 className="text-2xl font-bold text-gray-950">
//           Campaign Not Found
//         </h2>

//         <p className="mt-2 text-gray-600">
//           The campaign you are looking for does not exist.
//         </p>

//         <button
//           type="button"
//           onClick={() => navigate("/campaigns")}
//           className="mt-6 rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white transition hover:bg-gray-700"
//         >
//           Back to Campaigns
//         </button>
//       </section>
//     );
//   }

//   return (
//     <section className="min-h-screen bg-amber-50/60 px-4 py-10 sm:px-6 lg:px-10">
//       <div className="mx-auto max-w-7xl">

//         {/* Back Button */}
//         <button
//           type="button"
//           onClick={() => navigate("/campaigns")}
//           className="mb-8 inline-flex items-center gap-2 font-medium text-gray-700 transition hover:text-amber-700"
//         >
//           <ArrowLeft size={18} />
//           Back to Campaigns
//         </button>

//         <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-5">

//           {/* Campaign Information */}
//           <div className="space-y-6 lg:col-span-3">

//             <div className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm">

//               {/* Image & Heart Save Action */}
//               <div className="relative">
//                 <img
//                   src={campaign.imageurl}
//                   alt={campaign.title}
//                   className="h-64 w-full object-cover sm:h-80"
//                 />

//                 <span className="absolute left-5 top-5 rounded-full bg-amber-400 px-4 py-2 text-sm font-bold text-gray-950 shadow-sm">
//                   {campaign.category}
//                 </span>

//                 {/* Save Button */}
//                 <button
//                   type="button"
//                   aria-label={
//                     isSaved ? "Remove from saved" : "Save campaign"
//                   }
//                   onClick={handleToggleSave}
//                   className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur-sm transition hover:scale-110 hover:bg-white"
//                 >
//                   <Heart
//                     className={`h-5 w-5 transition-colors ${
//                       isSaved
//                         ? "fill-red-500 text-red-500"
//                         : "text-slate-600"
//                     }`}
//                   />
//                 </button>
//               </div>

//               <div className="p-6 sm:p-8">
//                 <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-700">
//                   Be the reason for change
//                 </p>

//                 <h1 className="text-3xl font-extrabold leading-tight text-gray-950 sm:text-4xl">
//                   {campaign.title}
//                 </h1>

//                 <p className="mt-5 leading-7 text-gray-600">
//                   {campaign.description}
//                 </p>

//                 {/* Fundraising Target */}
//                 <div className="mt-7 rounded-xl bg-linear-to-r from-amber-100 via-yellow-50 to-white p-5">
//                   <div className="flex items-center gap-3">
//                     <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 text-gray-950">
//                       <HandHeart size={23} />
//                     </div>

//                     <div>
//                       <p className="text-sm text-gray-600">
//                         Campaign fundraising target
//                       </p>

//                       <p className="text-2xl font-extrabold text-gray-950">
//                         ₹
//                         {Number(
//                           campaign.targetAmount
//                         ).toLocaleString("en-IN")}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Why Your Donation Matters */}
//             <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
//               <h2 className="text-xl font-bold text-gray-950">
//                 Your Support Makes a Difference
//               </h2>

//               <p className="mt-3 leading-7 text-gray-600">
//                 Every contribution helps CareConnect support women,
//                 protect children, and create opportunities for a
//                 better future. Together, we can turn compassion
//                 into meaningful action.
//               </p>

//               <div className="mt-5 flex items-start gap-3">
//                 <ShieldCheck
//                   size={22}
//                   className="mt-1 shrink-0 text-amber-600"
//                 />

//                 <div>
//                   <h3 className="font-semibold text-gray-900">
//                     Give with confidence
//                   </h3>

//                   <p className="mt-1 text-sm leading-6 text-gray-600">
//                     Please verify your details before submitting
//                     your donation information.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Donation Form */}
//           <div className="lg:col-span-2">
//             <CampaignDonationForm
//               register={register}
//               errors={errors}
//               isSubmitting={isSubmitting}
//               onSubmit={handleDonationFormSubmit}
//             />
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// };

// export default CampaignDetails;







import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Heart,
  ShieldCheck,
  HandHeart,
} from "lucide-react";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import useProtectedAction from "../hooks/useProtectedAction";

import { getCampaignsThunk } from "../store/slice/campaignCrud.slice";

import {
  campaignDonationSchema,
  type DonationFormData,
} from "../services/validation/campaignDonationSchema";

import CampaignDonationForm from "../components/campains/CampaignDonationForm";

import type { CampaignDonationPayload } from "../types/interface/campaignDonation.interface";

import { createCampaignSupportFns } from "../services/helper/api-functions/campaignSupport.function";

const formatINR = (amount: number) =>
  `₹${amount.toLocaleString("en-IN")}`;

const CampaignDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  // Authentication check
  const checkAuthentication = useProtectedAction();

  const { campaigns, isLoading } = useAppSelector(
    (state) => state.campaignCrud
  );

  const { user } = useAppSelector(
    (state) => state.auth
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Fetch campaigns from Appwrite
  useEffect(() => {
    dispatch(
      getCampaignsThunk({
        page: 1,
        limit: 10,
      })
    );
  }, [dispatch]);

  // Find selected campaign
  const campaign = campaigns.find((item) => item.$id === id);

  // Calculate fundraising progress
  const raisedAmount = Number(campaign?.raisedAmount) || 0;
  const targetAmount = Number(campaign?.targetAmount) || 0;

  const progress =
    targetAmount > 0
      ? Math.min((raisedAmount / targetAmount) * 100, 100)
      : 0;

  // React Hook Form
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DonationFormData>({
    resolver: yupResolver(campaignDonationSchema),
    defaultValues: {
      donorName: "",
      email: "",
      phone: "",
      amount: undefined,
      message: "",
    },
  });

  // Auto-fill donor details for logged-in users
  useEffect(() => {
    if (user) {
      reset({
        donorName: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        amount: undefined,
        message: "",
      });
    }
  }, [user, reset]);

  // Toggle Save / Favorite Handler
  const handleToggleSave = () => {
    setIsSaved((prev) => {
      const nextState = !prev;

      toast.success(
        nextState
          ? "Campaign saved to your favorites!"
          : "Campaign removed from your favorites."
      );

      return nextState;
    });
  };

  // Handle donation submission
  const onSubmit = async (data: CampaignDonationPayload) => {
    if (!campaign) return;

    try {
      setIsSubmitting(true);

      const supportPayload = {
        campaignId: campaign.$id,
        donorName: data.donorName,
        email: data.email,
        phone: data.phone,
        amount: data.amount,
        message: data.message || "",
      };

      const response = await createCampaignSupportFns(
        supportPayload
      );

      console.log("Campaign donation support response:", response);

      if (response.success) {
        toast.success(response.message);
        reset();
      } else {
        toast.error(
          response.message || "Submission Failed"
        );
      }
    } catch (error) {
      console.error("Campaign Support Error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Check authentication before form validation
  const handleDonationFormSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    if (!checkAuthentication()) {
      event.preventDefault();
      toast.info("To support this campaign, please login first.");
      return;
    }

    handleSubmit(onSubmit)(event);
  };

  // Loading State
  if (isLoading) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-amber-50/60 px-4">
        <p className="text-sm font-medium text-gray-600">
          Loading campaign details...
        </p>
      </section>
    );
  }

  // Campaign Not Found
  if (!campaign) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center bg-amber-50 px-4 text-center">
        <Heart className="mb-4 h-12 w-12 text-amber-500" />

        <h2 className="text-2xl font-bold text-gray-950">
          Campaign Not Found
        </h2>

        <p className="mt-2 text-gray-600">
          The campaign you are looking for does not exist.
        </p>

        <button
          type="button"
          onClick={() => navigate("/campaigns")}
          className="mt-6 rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white transition hover:bg-gray-700"
        >
          Back to Campaigns
        </button>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-amber-50/60 px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate("/campaigns")}
          className="mb-8 inline-flex items-center gap-2 font-medium text-gray-700 transition hover:text-amber-700"
        >
          <ArrowLeft size={18} />
          Back to Campaigns
        </button>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-5">

          {/* Campaign Information */}
          <div className="space-y-6 lg:col-span-3">

            <div className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm">

              {/* Image & Save Action */}
              <div className="relative">
                <img
                  src={campaign.imageurl}
                  alt={campaign.title}
                  className="h-64 w-full object-cover sm:h-80"
                />

                <span className="absolute left-5 top-5 rounded-full bg-amber-400 px-4 py-2 text-sm font-bold text-gray-950 shadow-sm">
                  {campaign.category}
                </span>

                {/* Save Button */}
                <button
                  type="button"
                  aria-label={
                    isSaved ? "Remove from saved" : "Save campaign"
                  }
                  onClick={handleToggleSave}
                  className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur-sm transition hover:scale-110 hover:bg-white"
                >
                  <Heart
                    className={`h-5 w-5 transition-colors ${
                      isSaved
                        ? "fill-red-500 text-red-500"
                        : "text-slate-600"
                    }`}
                  />
                </button>
              </div>

              <div className="p-6 sm:p-8">

                <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-700">
                  Be the reason for change
                </p>

                <h1 className="text-3xl font-extrabold leading-tight text-gray-950 sm:text-4xl">
                  {campaign.title}
                </h1>

                <p className="mt-5 leading-7 text-gray-600">
                  {campaign.description}
                </p>

                {/* Fundraising Progress */}
                <div className="mt-7 rounded-xl bg-linear-to-r from-amber-100 via-yellow-50 to-white p-5">

                  {/* Raised Amount and Target */}
                  <div className="grid grid-cols-2 gap-4">

                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        Amount Raised
                      </p>

                      <p className="mt-1 text-2xl font-extrabold text-green-800">
                        {formatINR(raisedAmount)}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        Fundraising Target
                      </p>

                      <p className="mt-1 text-2xl font-extrabold text-gray-950">
                        {formatINR(targetAmount)}
                      </p>
                    </div>

                  </div>

                  {/* Progress Bar */}
                  <div className="mt-6">

                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-semibold text-gray-700">
                        Fundraising Progress
                      </span>

                      <span className="text-sm font-bold text-amber-800">
                        {Math.round(progress)}%
                      </span>
                    </div>

                    <div className="h-3 w-full overflow-hidden rounded-full bg-amber-200">
                      <div
                        className="h-full rounded-full bg-yellow-400 transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <p className="mt-2 text-xs text-gray-600">
                      {formatINR(raisedAmount)} raised out of{" "}
                      {formatINR(targetAmount)}
                    </p>

                  </div>

                  {/* Support Information */}
                  <div className="mt-5 flex items-center gap-3 border-t border-amber-200 pt-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 text-gray-950">
                      <HandHeart size={23} />
                    </div>

                    <p className="text-sm leading-6 text-gray-700">
                      Every successful contribution brings this campaign
                      closer to its fundraising goal.
                    </p>
                  </div>

                </div>
              </div>
            </div>

            {/* Why Your Donation Matters */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

              <h2 className="text-xl font-bold text-gray-950">
                Your Support Makes a Difference
              </h2>

              <p className="mt-3 leading-7 text-gray-600">
                Every contribution helps CareConnect support women,
                protect children, and create opportunities for a
                better future. Together, we can turn compassion
                into meaningful action.
              </p>

              <div className="mt-5 flex items-start gap-3">
                <ShieldCheck
                  size={22}
                  className="mt-1 shrink-0 text-amber-600"
                />

                <div>
                  <h3 className="font-semibold text-gray-900">
                    Give with confidence
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Please verify your details before submitting
                    your donation information.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Donation Form */}
          <div className="lg:col-span-2">
            <CampaignDonationForm
              register={register}
              errors={errors}
              isSubmitting={isSubmitting}
              onSubmit={handleDonationFormSubmit}
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default CampaignDetails;
