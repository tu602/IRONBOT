"use client";

import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cn } from "@/lib/utils";

interface AvatarProps extends React.ComponentProps<typeof AvatarPrimitive.Root> {
  status?: "online" | "offline" | "away";
  shimmer?: boolean;
}

export function Avatar({
  className,
  children,
  status = "online",
  shimmer = true,
  ...props
}: AvatarProps) {
  return (
    <div className="relative inline-block">
      {/* Main Avatar Root */}
      <AvatarPrimitive.Root
        data-slot="avatar"
        className={cn(
          "relative flex size-12 shrink-0 overflow-hidden rounded-full ring-2 ring-transparent transition-all duration-300 hover:ring-primary/60 hover:scale-[1.05]",
          shimmer && "shadow-[0_0_10px_rgba(59,130,246,0.3)]",
          className
        )}
        {...props}
      >
        {children}
      </AvatarPrimitive.Root>

      {/* Status Indicator */}
      <span
        className={cn(
          "absolute bottom-0 right-0 size-3.5 rounded-full border-2 border-background",
          status === "online" && "bg-green-500",
          status === "offline" && "bg-gray-400",
          status === "away" && "bg-yellow-400 animate-pulse"
        )}
      />
    </div>
  );
}

export function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        "aspect-square size-full object-cover transition-all duration-500 hover:scale-105",
        className
      )}
      {...props}
    />
  );
}

export function AvatarFallback({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full text-sm font-medium text-white bg-gradient-to-r from-blue-600 via-violet-500 to-pink-500 animate-pulse relative overflow-hidden",
        className
      )}
      {...props}
    >
      {/* Optional shimmer overlay */}
      <span className="absolute inset-0 w-[200%] bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
      <span className="relative z-10">{children}</span>
    </AvatarPrimitive.Fallback>
  );
}

