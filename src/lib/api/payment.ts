export interface PaymentResponse {
    success: boolean;
    transactionId?: string;
    message: string;
}

export interface PaymentRequest {
    amount: number;
    productDetails: {
        productId: string;
        productName: string;
        quantity: number;
    }[];
}

export async function initiatePayment(data: PaymentRequest): Promise<PaymentResponse> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Simulate 90% success rate
    const isSuccess = Math.random() < 0.9;

    if (isSuccess) {
        return {
            success: true,
            transactionId: `TXN-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            message: "Payment initiated successfully",
        };
    } else {
        return {
            success: false,
            message: "Payment failed due to network error",
        };
    }
}

export async function verifyPayment(transactionId: string): Promise<PaymentResponse> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return {
        success: true,
        transactionId,
        message: "Payment verified successfully",
    };
}
