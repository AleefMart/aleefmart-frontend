import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  configData: null,
  language: "",
  countryCode: "",
  modules: [],
  landingPageData: null,
  currencies: [],
  selectedCountry: null,
};

// Action creators are generated for each case reducer function
export const configDataSlice = createSlice({
  name: "config-data",
  initialState,
  reducers: {
    setConfigData: (state, action) => {
      state.configData = action.payload;
    },
    setLanguage: (state, action) => {
      state.language = action.payload;
    },
    setCountryCode: (state, action) => {
      state.countryCode = action.payload;
    },
    setModules: (state, action) => {
      state.modules = action.payload.map((item) => item);
    },
    setLandingPageData: (state, action) => {
      state.landingPageData = action.payload;
    },
    setCurrencies: (state, action) => {
      state.currencies = action.payload ?? [];
    },
    setSelectedCountry: (state, action) => {
      state.selectedCountry = action.payload;
    },
  },
});

export const {
  setLandingPageData,
  setConfigData,
  setCountryCode,
  setLanguage,
  setModules,
  setCurrencies,
  setSelectedCountry,
} = configDataSlice.actions;

export default configDataSlice.reducer;
