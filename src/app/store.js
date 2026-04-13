import { configureStore } from "@reduxjs/toolkit";
import weatherSlice from "./../features/getWeather/getWeather";

export const store = configureStore({
  reducer: { weatherSlice },
});
