import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import pizzaService from "../../services/pizzaService";

// FETCH ALL PIZZAS
export const fetchPizzas = createAsyncThunk(
    "pizza/fetchPizzas",
    async (_, thunkAPI) => {
        try {
            return await pizzaService.getAllPizzas();
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data || error.message
            );
        }
    }
);

const initialState = {
    pizzas: [],
    loading: false,
    error: null
};

const pizzaSlice = createSlice({
    name: "pizza",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchPizzas.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchPizzas.fulfilled, (state, action) => {
                state.loading = false;
                state.pizzas = action.payload;
            })
            .addCase(fetchPizzas.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export default pizzaSlice.reducer;