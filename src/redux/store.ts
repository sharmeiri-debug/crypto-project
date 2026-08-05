import { configureStore } from "@reduxjs/toolkit";
import {selectedCoinReducer} from "./selectedCoinsSlice";

export const store = configureStore({
    reducer: {
        selectedCoins: selectedCoinReducer,

    },
});

store.subscribe(() => {
    const selectedCoins = store.getState().selectedCoins.selectedCoins;
  
    localStorage.setItem(
      "selectedCoins",
      JSON.stringify(selectedCoins)
    );
  });
  
export type RootState = ReturnType<typeof store.getState>;