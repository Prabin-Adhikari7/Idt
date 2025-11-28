import { Product } from "@/types";
import { MOCK_PRODUCTS } from "./mockProducts";

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const productsApi = {
    getAll: async (): Promise<Product[]> => {
        await delay(300);
        return MOCK_PRODUCTS;
    },

    getFeatured: async (): Promise<Product[]> => {
        await delay(300);
        return MOCK_PRODUCTS.filter((product) => product.isFeatured);
    },

    getBySlug: async (slug: string): Promise<Product | null> => {
        await delay(300);
        return MOCK_PRODUCTS.find((product) => product.slug === slug) || null;
    },

    getByCategory: async (category: string): Promise<Product[]> => {
        await delay(300);
        if (!category || category === "all") {
            return MOCK_PRODUCTS;
        }
        return MOCK_PRODUCTS.filter(
            (product) => product.category.toLowerCase() === category.toLowerCase()
        );
    },

    search: async (query: string): Promise<Product[]> => {
        await delay(300);
        if (!query) {
            return MOCK_PRODUCTS;
        }
        const lowerQuery = query.toLowerCase();
        return MOCK_PRODUCTS.filter(
            (product) =>
                product.name.toLowerCase().includes(lowerQuery) ||
                product.description.toLowerCase().includes(lowerQuery) ||
                product.category.toLowerCase().includes(lowerQuery)
        );
    },

    getNewArrivals: async (): Promise<Product[]> => {
        await delay(300);
        return MOCK_PRODUCTS.filter((product) => product.isNew);
    },

    getCategories: async (): Promise<string[]> => {
        const categories = new Set(MOCK_PRODUCTS.map((product) => product.category));
        return Array.from(categories).sort();
    },
};
