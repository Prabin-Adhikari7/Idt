"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface PaymentButtonProps {
    amount: number;
    onSuccess: () => void;
    onError: () => void;
}

export function PaymentButton({ amount, onSuccess, onError }: PaymentButtonProps) {
    const [loading, setLoading] = useState(false);

    const handlePayment = async () => {
        setLoading(true);
        try {
            // Simulate API call to eSewa or backend
            await new Promise((resolve) => setTimeout(resolve, 2000));

            // For now, just simulate success
            // In real implementation, this would redirect to eSewa or handle callback
            onSuccess();
            toast.success("Payment successful!");
        } catch (error) {
            console.error("Payment failed", error);
            onError();
            toast.error("Payment failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Button
            className="w-full bg-[#60bb46] hover:bg-[#4da037] text-white"
            size="lg"
            onClick={handlePayment}
            disabled={loading}
        >
            {loading ? "Processing..." : `Pay Rs. ${amount} with eSewa`}
        </Button>
    );
}
