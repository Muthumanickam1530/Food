import { configureStore } from '@reduxjs/toolkit'
import CounterSiceResucer from "./countersSlice"
import CartSliceReducer from "./cardSlice"
export const Reduxstore = configureStore({
  reducer: {
     counter:CounterSiceResucer,
     cart:CartSliceReducer
  },
})