"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SecondaryButtonProps {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function SecondaryButton({
  children = "View Menu",
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: Partial<SecondaryButtonProps>) {
  return (
    <Button
      variant="outline"
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "rounded-lg border-[#722F37]/40 bg-transparent px-6 py-3 font-lato font-medium text-[#722F37] transition-all duration-300 hover:border-[#722F37] hover:bg-[#722F37]/5",
        className
      )}
    >
      {children}
    </Button>
  );
}
