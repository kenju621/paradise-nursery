import { createSlice, createSelector } from "@reduxjs/toolkit";
import { PLANTS } from "../data/plants";

const initialState = {
  items: {}, // { [plantId]: qty }
};

const slice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {
      const id = action.payload;
      state.items[id] = (state.items[id] || 0) + 1;
    },
    increment: (state, action) => {
      const id = action.payload;
      state.items[id] = (state.items[id] || 0) + 1;
    },
    decrement: (state, action) => {
      const id = action.payload;
      const next = (state.items[id] || 0) - 1;
      if (next <= 0) delete state.items[id];
      else state.items[id] = next;
    },
    removeItem: (state, action) => {
      const id = action.payload;
      delete state.items[id];
    },
    clear: (state) => {
      state.items = {};
    },
    setFromStorage: (state, action) => {
      state.items = action.payload || {};
    },
  },
});

export const { addItem, increment, decrement, removeItem, clear, setFromStorage } =
  slice.actions;

export default slice.reducer;

// Selectors
export const selectItems = (state) => state.cart.items;

export const selectTotalCount = createSelector([selectItems], (items) =>
  Object.values(items).reduce((s, q) => s + q, 0)
);

export const selectCartRows = createSelector([selectItems], (items) => {
  return Object.entries(items)
    .map(([id, qty]) => {
      const plant = PLANTS.find((p) => p.id === id);
      if (!plant) return null;
      return {
        plant,
        qty,
        lineTotal: plant.price * qty,
      };
    })
    .filter(Boolean);
});

export const selectGrandTotal = createSelector([selectCartRows], (rows) =>
  rows.reduce((s, r) => s + r.lineTotal, 0)
);
