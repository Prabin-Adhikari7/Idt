export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    salePrice?: number;
    images: string[];
    category: string;
    stock: number;
    isFeatured?: boolean;
    isNew?: boolean;
    rating?: number;
    reviewCount?: number;
    attributes?: {
        weight?: string;
        origin?: string;
        harvestDate?: string;
    };
}

export interface CartItem extends Product {
    quantity: number;
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: 'user' | 'admin';
}

export interface Address {
    fullName: string;
    email: string;
    phone: string;
    streetAddress: string;
    city: string;
    state: string;
    zipCode: string;
}

export interface Order {
    id: string;
    items: CartItem[];
    shippingAddress: Address;
    paymentMethod: 'esewa' | 'cod';
    paymentStatus: 'pending' | 'paid' | 'failed';
    totalAmount: number;
    createdAt: string;
    status: 'pending' | 'processing' | 'shipped' | 'delivered';
}