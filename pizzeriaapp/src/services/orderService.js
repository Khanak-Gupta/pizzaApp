import api from "./api";

const orderService = {

    // CREATE ORDER
    createOrder: async (order) => {
        const response = await api.post(
            "/orders",
            order
        );

        return response.data;
    },

    // GET ORDERS OF LOGGED-IN USER
    getUserOrders: async (userId) => {
        const response = await api.get(
            `/orders?userId=${userId}`
        );

        return response.data;
    },

    // GET SINGLE ORDER
    getOrderById: async (id) => {
        const response = await api.get(
            `/orders/${id}`
        );
        return response.data;
    }
};
export default orderService;