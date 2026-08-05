import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Coin } from "../models/Coin";

interface SelectedCoinsState {
  selectedCoins: Coin[];
}
const savedSelectedCoins = localStorage.getItem("selectedCoins");

const initialState: SelectedCoinsState = {
  selectedCoins: savedSelectedCoins
    ? JSON.parse(savedSelectedCoins)
    : [],
};
const selectedCoinsSlice = createSlice({
  name: "selectedCoins",
  initialState,
  reducers: {
    addCoin: (state, action: PayloadAction<Coin>) => {
      const existingCoin = state.selectedCoins.find(
        (coin) => coin.id === action.payload.id
      );
    
      if (existingCoin) {
        return;
      }
    
      state.selectedCoins.push(action.payload);
    },
    removeCoin: (state, action: PayloadAction<Coin>) => {
      state.selectedCoins = state.selectedCoins.filter(
        (coin) => coin.id !== action.payload.id
      );
    },
  },
});
export const { addCoin, removeCoin } = selectedCoinsSlice.actions;
export const selectedCoinReducer = selectedCoinsSlice.reducer;