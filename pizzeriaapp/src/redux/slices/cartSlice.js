import {
    createSlice,
    createAsyncThunk
} from "@reduxjs/toolkit";

import cartService from "../../services/cartService";


// FETCH CART
export const fetchCart = createAsyncThunk(
    "cart/fetchCart",
    async (userId, thunkAPI) => {
        try {
            return await cartService.getCartByUser(userId);
        }
        catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

// ADD TO CART
export const addToCart = createAsyncThunk(
    "cart/addToCart",
    async (item, thunkAPI) => {
        try {
            const state = thunkAPI.getState();
            const cartItems = state.cart.items;
            const currentIngredients = (item.selectedIngredients || [])
                .map(i => String(i.id))
                .sort();
            const existingItem = cartItems.find(cartItem => {
                const cartIngredients = (cartItem.selectedIngredients || [])
                    .map(i => String(i.id))
                    .sort();
                return (
                    cartItem.userId === item.userId &&
                    cartItem.pizzaId === (item.pizzaId || item.id) &&
                    JSON.stringify(cartIngredients) === JSON.stringify(currentIngredients)
                );
            });
            // SAME CUSTOM PIZZA
            if (existingItem) {
                const updatedItem = {
                    ...existingItem,
                    quantity: existingItem.quantity + 1
                };
                await cartService.updateItem(
                    existingItem.id,
                    updatedItem
                );
                return updatedItem;
            }

            // NEW CUSTOM PIZZA
            const newItem = {
                userId: item.userId,
                pizzaId: item.pizzaId || item.id,
                name: item.name,
                image: item.image,
                quantity: 1,
                basePrice: item.basePrice || item.price,
                extraPrice: item.extraPrice || 0,
                price: item.price,
                selectedIngredients: item.selectedIngredients || []
            };

            return await cartService.addItem(newItem);
        }

        catch (error) {
            return thunkAPI.rejectWithValue(
                error.message
            );
        }
    }
);

// UPDATE QUANTITY
export const updateQuantity = createAsyncThunk(
    "cart/updateQuantity",
    async ({ item, quantity }, thunkAPI) => {
        try {
            if (quantity <= 0) {
                await cartService.removeItem(item.id);
                return {
                    remove: true,
                    id: item.id
                };
            }
            const updatedItem = {
                ...item,
                quantity
            };
            await cartService.updateQuantity(
                item.id,
                updatedItem
            );
            return updatedItem;
        }
        catch (error) {
            return thunkAPI.rejectWithValue(
                error.message
            );
        }
    }
);
// REMOVE ITEM
export const removeCartItem = createAsyncThunk(
    "cart/remove",
    async (id, thunkAPI) => {
        try {
            await cartService.removeItem(id);
            return id;
        }
        catch (error) {
            return thunkAPI.rejectWithValue(
                error.message
            );
        }
    }
);
// INITIAL STATE
const initialState = {
    items: [],
    totalItems: 0,
    totalAmount: 0,
    loading: false,
    error: null
};

// CALCULATE TOTALS
const calculateTotals = (state) => {
    state.totalItems = state.items.reduce(
        (sum, item) => sum + item.quantity,
        0
    );
    state.totalAmount = state.items.reduce(
        (sum, item) =>
            sum + (item.price * item.quantity),
        0
    );
};
// SLICE
const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        clearState: (state) => {
            state.items = [];
            state.totalItems = 0;
            state.totalAmount = 0;
            state.loading = false;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // FETCH CART
            .addCase(fetchCart.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCart.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
                calculateTotals(state);
            })
            .addCase(fetchCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // ADD TO CART
            .addCase(addToCart.fulfilled, (state, action) => {
                const index = state.items.findIndex(
                    item => item.id === action.payload.id
                );
                if (index !== -1) {
                    state.items[index] = action.payload;
                }
                else {
                    state.items.push(action.payload);
                }
                calculateTotals(state);
            })

            // UPDATE QUANTITY
            .addCase(updateQuantity.fulfilled, (state, action) => {
                if (action.payload.remove) {
                    state.items = state.items.filter(
                        item => item.id !== action.payload.id
                    );
                }
                else {
                    const index = state.items.findIndex(
                        item => item.id === action.payload.id
                    );
                    if (index !== -1) {
                        state.items[index] = action.payload;
                    }
                }
                calculateTotals(state);
            })

            // REMOVE ITEM
            .addCase(removeCartItem.fulfilled, (state, action) => {
                state.items = state.items.filter(
                    item => item.id !== action.payload
                );
                calculateTotals(state);
            });
    }

});

export const {
    clearState
} = cartSlice.actions;

export default cartSlice.reducer;