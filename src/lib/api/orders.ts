import { Order } from "@/types";
import { MOCK_ORDERS } from "./mockOrders";

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const ordersApi = {
    getAll: async (): Promise<Order[]> => {
        await delay(300);
        return MOCK_ORDERS;
    },

    getById: async (id: string): Promise<Order | null> => {
        await delay(300);
        return MOCK_ORDERS.find((order) => order.id === id) || null;
    },

    create: async (order: Omit<Order, "id" | "createdAt" | "status">): Promise<Order> => {
        await delay(500);
        const newOrder: Order = {
            ...order,
            id: `ORD-${Date.now()}`,
            createdAt: new Date().toISOString(),
            status: "pending",
        };
        // In a real app, we would push to database
        // MOCK_ORDERS.unshift(newOrder);
        return newOrder;
    },
};
