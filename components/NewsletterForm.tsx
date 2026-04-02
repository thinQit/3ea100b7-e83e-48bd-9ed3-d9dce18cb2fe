"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import PrimaryButton from "@/components/PrimaryButton";

interface NewsletterFormProps {
  placeholder?: string;
  buttonLabel?: string;
}

export default function NewsletterForm({
  placeholder = "Enter your email",
  buttonLabel = "Subscribe",
}: Partial<NewsletterFormProps>) {
  const [email, setEmail] = React.useState("");
  const [state, setState] = React.useState<"idle" | "loading" | "success" | "error">("idle");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("failed");
      setState("success");
      setEmail("");
    } catch {
      setState("error");
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
      <Input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={placeholder}
        className="border-[#722F37]/25 bg-white/90"
      />
      <PrimaryButton type="submit">{state === "loading" ? "Sending..." : buttonLabel}</PrimaryButton>
    </form>
  );
}
