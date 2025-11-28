import { User } from "@/types";

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const authApi = {
    login: async (credentials: any): Promise<{ user: User; token: string }> => {
        await delay(500);
        return {
            user: {
                id: "1",
                name: "John Doe",
                email: credentials.email,
                role: "user",
            },
            token: "mock-jwt-token",
        };
    },

    register: async (data: any): Promise<{ user: User; token: string }> => {
        await delay(500);
        return {
            user: {
                id: "1",
                name: data.name,
                email: data.email,
                role: "user",
            },
            token: "mock-jwt-token",
        };
    },

    logout: async (): Promise<void> => {
        await delay(200);
    },

    getProfile: async (): Promise<User | null> => {
        await delay(200);
        return {
            id: "1",
            name: "John Doe",
            email: "john@example.com",
            role: "user",
        };
    },
};
