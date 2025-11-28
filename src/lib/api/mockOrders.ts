import { Order } from "@/types";

export const MOCK_ORDERS: Order[] = [
    {
        id: "ORD-2024-001",
        items: [
            {
                id: "1",
                name: "Ilam Golden Tips",
                slug: "ilam-golden-tips",
                description: "Premium golden tips tea from the hills of Ilam.",
                price: 1500,
                salePrice: 1200,
                images: ["/images/products/golden-tips-1.jpg"],
                category: "Black Tea",
                stock: 25,
                quantity: 2,
            },
            {
                id: "5",
                name: "Oolong Tea Premium",
                slug: "oolong-tea-premium",
                description: "Semi-oxidized oolong tea with complex flavor profile.",
                price: 1800,
                images: ["/images/products/oolong-1.jpg"],
                category: "Oolong Tea",
                stock: 30,
                quantity: 1,
            },
        ],
        shippingAddress: {
            fullName: "John Doe",
            email: "john@example.com",
            phone: "+977 9800000000",
            streetAddress: "123 Tea Street",
            city: "Kathmandu",
            state: "Bagmati",
            zipCode: "44600",
        },
        paymentMethod: "esewa",
        paymentStatus: "paid",
        totalAmount: 4300,
        createdAt: "2024-11-25T10:30:00Z",
        status: "delivered",
    },
    {
        id: "ORD-2024-002",
        items: [
            {
                id: "2",
                name: "Himalayan Green Tea",
                slug: "himalayan-green-tea",
                description: "Fresh and vibrant green tea grown in the pristine Himalayan foothills.",
                price: 800,
                images: ["/images/products/green-tea-1.jpg"],
                category: "Green Tea",
                stock: 50,
                quantity: 3,
            },
        ],
        shippingAddress: {
            fullName: "Jane Smith",
            email: "jane@example.com",
            phone: "+977 9811111111",
            streetAddress: "456 Mountain Road",
            city: "Pokhara",
            state: "Gandaki",
            zipCode: "33700",
        },
        paymentMethod: "cod",
        paymentStatus: "pending",
        totalAmount: 2500,
        createdAt: "2024-11-27T14:15:00Z",
        status: "shipped",
    },
    {
        id: "ORD-2024-003",
        items: [
            {
                id: "3",
                name: "Silver Needle White Tea",
                slug: "silver-needle-white-tea",
                description: "The most delicate and rare white tea made from unopened buds.",
                price: 2500,
                salePrice: 2100,
                images: ["/images/products/white-tea-1.jpg"],
                category: "White Tea",
                stock: 15,
                quantity: 1,
            },
            {
                id: "6",
                name: "Jasmine Pearl Tea",
                slug: "jasmine-pearl-tea",
                description: "Hand-rolled green tea pearls scented with fresh jasmine flowers.",
                price: 1400,
                images: ["/images/products/jasmine-pearl-1.jpg"],
                category: "Green Tea",
                stock: 40,
                quantity: 2,
            },
        ],
        shippingAddress: {
            fullName: "Ram Sharma",
            email: "ram@example.com",
            phone: "+977 9822222222",
            streetAddress: "789 Valley Lane",
            city: "Lalitpur",
            state: "Bagmati",
            zipCode: "44700",
        },
        paymentMethod: "esewa",
        paymentStatus: "paid",
        totalAmount: 5000,
        createdAt: "2024-11-26T09:45:00Z",
        status: "processing",
    },
    {
        id: "ORD-2024-004",
        items: [
            {
                id: "4",
                name: "Orthodox Black Tea",
                slug: "orthodox-black-tea",
                description: "Classic orthodox black tea with full-bodied flavor and rich aroma.",
                price: 600,
                images: ["/images/products/orthodox-black-1.jpg"],
                category: "Black Tea",
                stock: 100,
                quantity: 5,
            },
        ],
        shippingAddress: {
            fullName: "Sita Thapa",
            email: "sita@example.com",
            phone: "+977 9833333333",
            streetAddress: "321 Garden Path",
            city: "Bhaktapur",
            state: "Bagmati",
            zipCode: "44800",
        },
        paymentMethod: "cod",
        paymentStatus: "pending",
        totalAmount: 3100,
        createdAt: "2024-11-28T11:20:00Z",
        status: "pending",
    },
];

export async function getOrders(): Promise<Order[]> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));
    return MOCK_ORDERS;
}

export async function getOrderById(id: string): Promise<Order | null> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));
    return MOCK_ORDERS.find((order) => order.id === id) || null;
}
