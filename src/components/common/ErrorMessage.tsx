import { AlertCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface ErrorMessageProps {
    message: string;
    variant?: "error" | "warning";
    className?: string;
}

export function ErrorMessage({ message, variant = "error", className }: ErrorMessageProps) {
    const Icon = variant === "error" ? XCircle : AlertCircle;

    return (
        <div
            className={cn(
                "flex items-center gap-2 rounded-lg border p-4",
                variant === "error"
                    ? "border-destructive/50 bg-destructive/10 text-destructive"
                    : "border-yellow-500/50 bg-yellow-500/10 text-yellow-700 dark:text-yellow-500",
                className
            )}
        >
            <Icon className="h-5 w-5 flex-shrink-0" />
            <p className="text-sm font-medium">{message}</p>
        </div>
    );
}
