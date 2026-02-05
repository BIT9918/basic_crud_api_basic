import api from "/src/services/api.js"

export const getProducts = async () => {
    try {
        const response = await api.get("/products");
        let products = response.data.data;

        console.log(products)

        return products;
    } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
    }
};
