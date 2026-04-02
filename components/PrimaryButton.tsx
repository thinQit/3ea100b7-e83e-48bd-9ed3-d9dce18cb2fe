"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PrimaryButtonProps {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function PrimaryButton({
  children = "Reserve a Table",
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: Partial<PrimaryButtonProps>) {
  return (
    <Button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "rounded-lg bg-[#DDA15E] px-6 py-3 font-lato font-semibold text-[#2F1B14] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#c68a47] hover:shadow-md focus-visible:ring-[#DDA15E]",
        className
      )}
    >
      {children}
    </Button>
  );
}
