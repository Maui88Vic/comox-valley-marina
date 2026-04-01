"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { Send, CheckCircle, Phone, MapPin, Clock, Radio } from "lucide-react";
import { PageHero } from "@/components/PageHero";

type FormData = {
  name: string;
  email: string;
  message: string;
};

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    // In production: send to API route or form service
    await new Promise((resolve) => setTimeout(resolve, 800));
    console.log("Contact form submission:", data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="flex flex-col items-center rounded-lg p-12 text-center shadow-sm"
        style={{
          backgroundColor: "var(--color-white)",
          border: "1px solid var(--color-border)",
        }}
        role="alert"
        aria-live="polite"
      >
        <CheckCircle
          size={48}
          className="mb-4"
          style={{ color: "var(--color-success)" }}
          aria-hidden="true"
        />
        <h3 className="mb-3" style={{ color: "var(--color-navy)" }}>
          Message Received
        </h3>
        <p className="max-w-md text-base" style={{ color: "var(--color-slate)" }}>
          Thank you for reaching out. We&rsquo;ll get back to you as soon as we can during office hours.
        </p>
      </div>
    );
  }

  const fieldClass = `w-full rounded-sm border px-4 py-3 text-base transition-colors focus:outline-none focus:ring-2`;
  const fieldStyle = {
    borderColor: "var(--color-border)",
    color: "var(--color-ink)",
    backgroundColor: "var(--color-white)",
  };
  const focusRing = `focus:ring-[var(--color-amber)]`;
  const errorClass = "mt-1 text-sm text-red-700";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-sm font-semibold"
            style={{ color: "var(--color-ink)" }}
          >
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            aria-required="true"
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`${fieldClass} ${focusRing} ${errors.name ? "border-red-500" : ""}`}
            style={fieldStyle}
            {...register("name", { required: "Name is required" })}
          />
          {errors.name && (
            <p id="contact-name-error" className={errorClass} role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-sm font-semibold"
            style={{ color: "var(--color-ink)" }}
          >
            Email Address <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            aria-required="true"
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={`${fieldClass} ${focusRing} ${errors.email ? "border-red-500" : ""}`}
            style={fieldStyle}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address",
              },
            })}
          />
          {errors.email && (
            <p id="contact-email-error" className={errorClass} role="alert">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block text-sm font-semibold"
          style={{ color: "var(--color-ink)" }}
        >
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={6}
          aria-required="true"
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${fieldClass} ${focusRing} resize-none ${errors.message ? "border-red-500" : ""}`}
          style={fieldStyle}
          {...register("message", { required: "Please include a message" })}
        />
        {errors.message && (
          <p id="contact-message-error" className={errorClass} role="alert">
            {errors.message.message}
          </p>
        )}
      </div>

      <p
        className="rounded-sm p-4 text-sm italic leading-relaxed"
        style={{
          backgroundColor: "var(--color-mist)",
          color: "var(--color-slate)",
          border: "1px solid var(--color-border)",
        }}
      >
        This form is for general questions only. For moorage reservations, please visit the{" "}
        <a href="/reservations" style={{ color: "var(--color-sky)" }}>
          Reservations page
        </a>
        .
      </p>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 rounded-sm px-8 py-4 text-base font-semibold text-white transition-all active:scale-[0.98] disabled:opacity-60"
        style={{ backgroundColor: "var(--color-amber)" }}
      >
        {isSubmitting ? (
          "Sending..."
        ) : (
          <>
            <Send size={16} aria-hidden="true" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Comox Valley Marina"
        subtitle="General questions, visitor info, or anything else — we're here seven days a week."
      />

      <section
        className="py-20"
        style={{ backgroundColor: "var(--color-sand)" }}
        aria-labelledby="contact-section-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-[1fr_2fr]">

            {/* Contact info sidebar */}
            <aside aria-labelledby="contact-info-heading">
              <h2
                id="contact-info-heading"
                className="mb-8 text-2xl"
                style={{ color: "var(--color-navy)" }}
              >
                Marina Details
              </h2>
              <div className="space-y-7">
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: "var(--color-mist)" }}
                  >
                    <MapPin size={18} style={{ color: "var(--color-amber)" }} aria-hidden="true" />
                  </div>
                  <div>
                    <p
                      className="mb-1 text-xs font-semibold uppercase tracking-wider"
                      style={{ color: "var(--color-stone)" }}
                    >
                      Address
                    </p>
                    <address className="not-italic text-base font-medium" style={{ color: "var(--color-navy)" }}>
                      1805 Beaufort Avenue
                      <br />
                      Comox, BC V9M 1R9
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: "var(--color-mist)" }}
                  >
                    <Phone size={18} style={{ color: "var(--color-amber)" }} aria-hidden="true" />
                  </div>
                  <div>
                    <p
                      className="mb-1 text-xs font-semibold uppercase tracking-wider"
                      style={{ color: "var(--color-stone)" }}
                    >
                      Office Phone
                    </p>
                    <a
                      href="tel:+12503392930"
                      className="text-base font-medium no-underline"
                      style={{ color: "var(--color-navy)" }}
                    >
                      250-339-2930
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: "var(--color-mist)" }}
                  >
                    <Clock size={18} style={{ color: "var(--color-amber)" }} aria-hidden="true" />
                  </div>
                  <div>
                    <p
                      className="mb-1 text-xs font-semibold uppercase tracking-wider"
                      style={{ color: "var(--color-stone)" }}
                    >
                      Office Hours
                    </p>
                    <p className="text-base font-medium" style={{ color: "var(--color-navy)" }}>
                      Monday to Sunday
                      <br />
                      8:00&nbsp;am – 4:00&nbsp;pm
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: "var(--color-mist)" }}
                  >
                    <Radio size={18} style={{ color: "var(--color-amber)" }} aria-hidden="true" />
                  </div>
                  <div>
                    <p
                      className="mb-1 text-xs font-semibold uppercase tracking-wider"
                      style={{ color: "var(--color-stone)" }}
                    >
                      After-Hours Transient Moorage
                    </p>
                    <p className="text-base font-medium" style={{ color: "var(--color-navy)" }}>
                      Comox Valley Harbour Authority
                    </p>
                    <p className="text-sm" style={{ color: "var(--color-slate)" }}>
                      VHF Channel 66A{" "}
                      <span className="mx-1 text-stone-400">or</span>
                      <a href="tel:+12503396041" style={{ color: "var(--color-sky)" }}>
                        250-339-6041
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            {/* Form */}
            <div>
              <h2
                id="contact-section-heading"
                className="mb-8 text-2xl"
                style={{ color: "var(--color-navy)" }}
              >
                Send a Message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
