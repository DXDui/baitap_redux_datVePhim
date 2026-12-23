import { configureStore } from "@reduxjs/toolkit";

import bookingReducer from "../components/slice";

export const store = configureStore({
  reducer: {
    booking: bookingReducer,
  },
});
