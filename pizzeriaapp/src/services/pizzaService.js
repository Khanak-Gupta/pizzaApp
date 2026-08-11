import api from "./api";

const pizzaService = {

    // Get all pizzas
    getAllPizzas: async () => {
        const response = await api.get("/pizzas");
        return response.data;
    },

    // Get pizza by id
    getPizzaById: async (id) => {
        const response = await api.get(`/pizzas/${id}`);
        return response.data;
    }

};

export default pizzaService;