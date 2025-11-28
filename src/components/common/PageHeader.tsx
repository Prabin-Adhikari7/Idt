import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

interface PageHeaderProps {
    title: string;
    description?: string;
    className?: string;
    children?: React.ReactNode;
}

export function PageHeader({ title, description, className, children }: PageHeaderProps) {
    return (
        <div className={cn("space-y-4", className)}>
            <div className="flex items-center justify-between">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold font-serif tracking-tight sm:text-4xl">
                        {title}
                    </h1>
                    {description && (
                        <p className="text-muted-foreground">{description}</p>
                    )}
                </div>
                {children && <div>{children}</div>}
            </div>
            <Separator />
        </div>
    );
}
