




import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type {
  DonationFrequency,
  DonorDetailsData,
} from "../../types/interface/donation.Interface";

interface GlobalState {
  // Header
  isCanvasOpen: boolean;
  openMenu: boolean;

  // Donation Form
  donationStep: number;
  donationAmount: number;
  donationFrequency: DonationFrequency;
  donorDetails: DonorDetailsData | null;
}

const initialState: GlobalState = {
  isCanvasOpen: false,
  openMenu: false,

  donationStep: 0,
  donationAmount: 500,
  donationFrequency: "once",
  donorDetails: null,
};

const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers: {
    // Header
    setCanvasOpen: (state, action: PayloadAction<boolean>) => {
      state.isCanvasOpen = action.payload;
    },

    setOpenMenu: (state, action: PayloadAction<boolean>) => {
      state.openMenu = action.payload;
    },

    closeCanvas: (state) => {
      state.isCanvasOpen = false;
      state.openMenu = false;
    },

    // Donation Step
    setDonationStep: (state, action: PayloadAction<number>) => {
      state.donationStep = action.payload;
    },

    nextDonationStep: (state) => {
      if (state.donationStep < 2) {
        state.donationStep += 1;
      }
    },

    previousDonationStep: (state) => {
      if (state.donationStep > 0) {
        state.donationStep -= 1;
      }
    },

    // Donation Amount
    setDonationAmount: (state, action: PayloadAction<number>) => {
      state.donationAmount = action.payload;
    },

    // Donation Frequency
    setDonationFrequency: (
      state,
      action: PayloadAction<DonationFrequency>,
    ) => {
      state.donationFrequency = action.payload;
    },

    // Donor Details
    setDonorDetails: (
      state,
      action: PayloadAction<DonorDetailsData>,
    ) => {
      state.donorDetails = action.payload;
    },

    // Reset Form
    resetDonationForm: (state) => {
      state.donationStep = 0;
      state.donationAmount = 500;
      state.donationFrequency = "once";
      state.donorDetails = null;
    },
  },
});

export const {
  setCanvasOpen,
  setOpenMenu,
  closeCanvas,
  setDonationStep,
  nextDonationStep,
  previousDonationStep,
  setDonationAmount,
  setDonationFrequency,
  setDonorDetails,
  resetDonationForm,
} = globalSlice.actions;

export default globalSlice.reducer;
