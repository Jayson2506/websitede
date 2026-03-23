"use client";

import { useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { cn } from "@/lib/cn";

type FormStatus = "idle" | "submitting" | "success" | "error";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validateForm(name: string, email: string, message: string): FormErrors {
  const errors: FormErrors = {};
  if (!name.trim()) errors.name = "Please enter your name.";
  if (!email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!message.trim()) errors.message = "Please enter a message.";
  return errors;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(name, email, message);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    try {
      // TODO: Replace YOUR_FORM_ID with your Formspree form ID
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });
      if (response.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-16 px-6 md:py-24 md:px-8">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection delay={0} direction="up">
          <p className="text-sm font-bold tracking-widest uppercase text-accent-light text-center">
            GET IN TOUCH
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-center mt-4">
            Start a Conversation
          </h2>
          <p className="text-base text-muted text-center mt-4 max-w-2xl mx-auto">
            Tell us about your project and we&apos;ll respond within 24 hours with a
            plan to move forward.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.15} direction="up">
          <div className="max-w-xl mx-auto mt-12 bg-[#1a1a1a] border border-border rounded-xl p-6 md:p-8">
            {status === "success" ? (
              <div role="status" className="text-center py-8">
                <h3 className="text-xl font-bold text-foreground">Message Sent</h3>
                <p className="text-base text-muted mt-2">Thanks — we&apos;ll be in touch soon.</p>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit} noValidate>
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-bold text-foreground">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={cn(
                      "mt-2 w-full bg-[#111111] border rounded-lg px-3 py-3 text-base text-foreground placeholder:text-muted/50 focus:border-accent-light focus:outline-none focus:ring-1 focus:ring-accent-light/50",
                      errors.name ? "border-red-500" : "border-border"
                    )}
                  />
                  {errors.name && (
                    <p id="name-error" role="alert" className="text-sm text-red-500 mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-bold text-foreground">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={cn(
                      "mt-2 w-full bg-[#111111] border rounded-lg px-3 py-3 text-base text-foreground placeholder:text-muted/50 focus:border-accent-light focus:outline-none focus:ring-1 focus:ring-accent-light/50",
                      errors.email ? "border-red-500" : "border-border"
                    )}
                  />
                  {errors.email && (
                    <p id="email-error" role="alert" className="text-sm text-red-500 mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-bold text-foreground">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    placeholder="Tell us about your project..."
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={cn(
                      "mt-2 w-full bg-[#111111] border rounded-lg px-3 py-3 text-base text-foreground placeholder:text-muted/50 focus:border-accent-light focus:outline-none focus:ring-1 focus:ring-accent-light/50 resize-none",
                      errors.message ? "border-red-500" : "border-border"
                    )}
                  />
                  {errors.message && (
                    <p id="message-error" role="alert" className="text-sm text-red-500 mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="mt-8">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className={cn(
                      "w-full bg-accent text-foreground font-bold py-4 rounded-lg hover:shadow-[0_0_24px_rgba(167,139,250,0.4)] transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light active:scale-[0.98]",
                      status === "submitting" && "opacity-50 cursor-not-allowed"
                    )}
                  >
                    {status === "submitting" ? "Sending..." : "Send Message"}
                  </button>

                  {status === "error" && (
                    <p role="alert" className="text-sm text-red-500 mt-2 text-center">
                      Something went wrong. Please try again or email us directly.
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
