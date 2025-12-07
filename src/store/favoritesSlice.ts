
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FavoritesState {
  productIds: string[];
}

const initialState: FavoritesState = {
  productIds: JSON.parse(localStorage.getItem('favorites') || '[]'),
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const productId = action.payload;
      const index = state.productIds.indexOf(productId);
      
      if (index === -1) {
        // Add to favorites
        state.productIds.push(productId);
      } else {
        // Remove from favorites
        state.productIds.splice(index, 1);
      }
      
      // Persist to localStorage
      localStorage.setItem('favorites', JSON.stringify(state.productIds));
    },
    clearFavorites: (state) => {
      state.productIds = [];
      localStorage.removeItem('favorites');
    },
  },
});

export const { toggleFavorite, clearFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;

