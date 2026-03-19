"use client";

import { FormEvent, useState } from "react";

type FormState = {
  status: "idle" | "loading" | "success" | "error";
  message: string;
};

const initialState: FormState = {
  status: "idle",
  message: "",
};

export function ContactForm() {
  const [state, setState] = useState<FormState>(initialState);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ status: "loading", message: "Sending..." });

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setState({
        status: "success",
        message: "Thanks. I will get back to you shortly.",
      });
      form.reset();
    } catch {
      setState({
        status: "error",
        message: "Something went wrong. Please use LinkedIn or Upwork for now.",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-3xl border border-white/20 bg-white/5 p-6 md:p-8">
      <label className="grid gap-2">
        <span className="text-sm text-white/70">Your Name</span>
        <input
          required
          name="name"
          type="text"
          className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 outline-none transition focus:border-[#f97316]"
          placeholder="John Doe"
        />
      </label>

      <label className="grid gap-2">
        <span className="text-sm text-white/70">Email</span>
        <input
          required
          name="email"
          type="email"
          className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 outline-none transition focus:border-[#f97316]"
          placeholder="john@company.com"
        />
      </label>

      <label className="grid gap-2">
        <span className="text-sm text-white/70">Project Brief</span>
        <textarea
          required
          name="message"
          rows={4}
          className="rounded-xl border border-white/20 bg-black/20 px-4 py-3 outline-none transition focus:border-[#f97316]"
          placeholder="What are you building and what timeline do you have?"
        />
      </label>

      <button
        type="submit"
        disabled={state.status === "loading"}
        className="rounded-xl bg-[#f97316] px-5 py-3 font-semibold text-black transition hover:bg-[#fb923c] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {state.status === "loading" ? "Sending..." : "Start a Project"}
      </button>

      <p
        className={`text-sm ${
          state.status === "success"
            ? "text-emerald-400"
            : state.status === "error"
              ? "text-rose-400"
              : "text-white/60"
        }`}
      >
        {state.message || "You can also reach me instantly on LinkedIn or Upwork."}
      </p>
    </form>
  );
}
