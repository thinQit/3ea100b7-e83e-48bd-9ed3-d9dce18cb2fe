"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import PrimaryButton from "@/components/PrimaryButton";

export default function ReservationForm() {
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    date: "",
    time: "",
    guests: "2",
  });
  const [status, setStatus] = React.useState<"idle" | "loading" | "success" | "error">("idle");

  const update = (key: string, value: string) => setForm((p) => ({ ...p, [key]: value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.date || !form.time) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
      setForm({ name: "", email: "", date: "", time: "", guests: "2" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-xl border bg-white p-6 shadow-sm md:grid-cols-2">
      <Input placeholder="Full Name" value={form.name} onChange={(e) => update("name", e.target.value)} required />
      <Input type="email" placeholder="Email" value={form.email} onChange={(e) => update("email", e.target.value)} required />
      <Input type="date" value={form.date} onChange={(e) => update("date", e.target.value)} required />
      <Input type="time" value={form.time} onChange={(e) => update("time", e.target.value)} required />
      <Input type="number" min={1} max={20} value={form.guests} onChange={(e) => update("guests", e.target.value)} required />
      <div className="md:col-span-2">
        <PrimaryButton type="submit" className="w-full">
          {status === "loading" ? "Submitting..." : "Request Reservation"}
        </PrimaryButton>
      </div>
    </form>
  );
}
