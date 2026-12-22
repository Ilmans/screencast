import React from "react";
import { cn } from "@/lib/utils";

function InputWithIcon({
    type = "text",
    placeholder = "",
    id = "",
    name = "",
    icon,
    className,
    ...props
}) {
    return (
        <div className="relative flex items-center">
            <input
                type={type}
                id={id}
                name={name}
                placeholder={placeholder}
                {...props}
                className={cn(
                    "relative h-9 w-full rounded-md border border-transparent bg-accent pl-8 pr-4 text-sm text-muted-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                    className
                )}
            />
            <span className="pointer-events-none absolute left-3 flex size-4 items-center justify-center text-muted-foreground">
                {icon}
            </span>
        </div>
    );
}

export default InputWithIcon;
