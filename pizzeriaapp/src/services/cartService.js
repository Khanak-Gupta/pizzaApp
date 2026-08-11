import api from "./api";

const cartService = {
    
    // GET USER CART
    getCartByUser: async (userId) => {
        const response = await api.get("/cart", {
            params: {
                userId
            }
        });
        return response.data;
    },

    // ADD ITEM
    addItem: async (item) => {
        const response = await api.post("/cart", item);
        return response.data;
    },

    // UPDATE ITEM
    updateItem: async (id, item) => {
        const response = await api.put(`/cart/${id}`, item);
        return response.data;
    },

    // DELETE ITEM
    removeItem: async (id) => {
        await api.delete(`/cart/${id}`);
    },

    // UPDATE QUANTITY
    updateQuantity: async (id, updatedItem) => {
        const response = await api.put(
            `/cart/${id}`,
            updatedItem
        );
        return response.data;
    },

    // CLEAR USER CART
    clearUserCart: async (userId) => {
        const response = await api.get(
            `/cart?userId=${userId}`
        );
        const deleteRequests = response.data.map(
            item =>
                api.delete(`/cart/${item.id}`)
        );
        await Promise.all(deleteRequests);
        return true;
    },
};

export default cartService;