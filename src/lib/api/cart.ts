import { CartItem } from "@/types";

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const cartApi = {
    getCart: async (): Promise<CartItem[]> => {
        await delay(200);
        // In a real app, fetch from backend
        return [];
    },

    addToCart: async (item: CartItem): Promise<CartItem> => {
        await delay(200);
        return item;
    },

    removeFromCart: async (itemId: string): Promise<void> => {
        await delay(200);
    },

    updateQuantity: async (itemId: string, quantity: number): Promise<void> => {
        await delay(200);
    },

    clearCart: async (): Promise<void> => {
        await delay(200);
    },
};
