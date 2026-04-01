"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";

type FormData = {
  name: string;
  email: string;
  streetAddress: string;
  city: string;
  province: string;
  boatName: string;
  boatMake: string;
  boatLength: string;
  boatBeam: string;
  registrationNumber: string;
  message: string;
};

function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    // In production: send to API route or form service
    await new Promise((resolve) => setTimeout(resolve, 800));
    console.log("Reservation request:", data);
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
          Request Received
        </h3>
        <p className="max-w-md text-base" style={{ color: "var(--color-slate)" }}>
          Thank you for your reservation request. We&rsquo;ll be in touch if we
          can accommodate you. Due to high demand, only those we can
          accommodate will be contacted.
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
            htmlFor="name"
            className="mb-2 block text-sm font-semibold"
            style={{ color: "var(--color-ink)" }}
          >
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            aria-required="true"
            aria-describedby={errors.name ? "name-error" : undefined}
            className={`${fieldClass} ${focusRing} ${errors.name ? "border-red-500" : ""}`}
            style={fieldStyle}
            {...register("name", { required: "Name is required" })}
          />
          {errors.name && (
            <p id="name-error" className={errorClass} role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-semibold"
            style={{ color: "var(--color-ink)" }}
          >
            Email Address <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            aria-required="true"
            aria-describedby={errors.email ? "email-error" : undefined}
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
            <p id="email-error" className={errorClass} role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Street Address */}
        <div>
          <label
            htmlFor="streetAddress"
            className="mb-2 block text-sm font-semibold"
            style={{ color: "var(--color-ink)" }}
          >
            Street Address <span aria-hidden="true">*</span>
          </label>
          <input
            id="streetAddress"
            type="text"
            autoComplete="street-address"
            aria-required="true"
            className={`${fieldClass} ${focusRing}`}
            style={fieldStyle}
            {...register("streetAddress", { required: true })}
          />
        </div>

        {/* City */}
        <div>
          <label
            htmlFor="city"
            className="mb-2 block text-sm font-semibold"
            style={{ color: "var(--color-ink)" }}
          >
            City <span aria-hidden="true">*</span>
          </label>
          <input
            id="city"
            type="text"
            autoComplete="address-level2"
            aria-required="true"
            className={`${fieldClass} ${focusRing}`}
            style={fieldStyle}
            {...register("city", { required: true })}
          />
        </div>

        {/* Province */}
        <div>
          <label
            htmlFor="province"
            className="mb-2 block text-sm font-semibold"
            style={{ color: "var(--color-ink)" }}
          >
            Province / State <span aria-hidden="true">*</span>
          </label>
          <input
            id="province"
            type="text"
            autoComplete="address-level1"
            aria-required="true"
            className={`${fieldClass} ${focusRing}`}
            style={fieldStyle}
            {...register("province", { required: true })}
          />
        </div>

        {/* Boat Name */}
        <div>
          <label
            htmlFor="boatName"
            className="mb-2 block text-sm font-semibold"
            style={{ color: "var(--color-ink)" }}
          >
            Boat Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="boatName"
            type="text"
            aria-required="true"
            className={`${fieldClass} ${focusRing}`}
            style={fieldStyle}
            {...register("boatName", { required: true })}
          />
        </div>

        {/* Boat Make */}
        <div>
          <label
            htmlFor="boatMake"
            className="mb-2 block text-sm font-semibold"
            style={{ color: "var(--color-ink)" }}
          >
            Boat Make <span aria-hidden="true">*</span>
          </label>
          <input
            id="boatMake"
            type="text"
            aria-required="true"
            className={`${fieldClass} ${focusRing}`}
            style={fieldStyle}
            {...register("boatMake", { required: true })}
          />
        </div>

        {/* Boat Length */}
        <div>
          <label
            htmlFor="boatLength"
            className="mb-2 block text-sm font-semibold"
            style={{ color: "var(--color-ink)" }}
          >
            Boat Length (ft) <span aria-hidden="true">*</span>
          </label>
          <input
            id="boatLength"
            type="text"
            inputMode="numeric"
            aria-required="true"
            className={`${fieldClass} ${focusRing}`}
            style={fieldStyle}
            {...register("boatLength", { required: true })}
          />
        </div>

        {/* Boat Beam */}
        <div>
          <label
            htmlFor="boatBeam"
            className="mb-2 block text-sm font-semibold"
            style={{ color: "var(--color-ink)" }}
          >
            Boat Beam (ft) <span aria-hidden="true">*</span>
          </label>
          <input
            id="boatBeam"
            type="text"
            inputMode="numeric"
            aria-required="true"
            className={`${fieldClass} ${focusRing}`}
            style={fieldStyle}
            {...register("boatBeam", { required: true })}
          />
        </div>

        {/* Registration Number */}
        <div>
          <label
            htmlFor="registrationNumber"
            className="mb-2 block text-sm font-semibold"
            style={{ color: "var(--color-ink)" }}
          >
            Registration Number <span aria-hidden="true">*</span>
          </label>
          <input
            id="registrationNumber"
            type="text"
            aria-required="true"
            className={`${fieldClass} ${focusRing}`}
            style={fieldStyle}
            {...register("registrationNumber", { required: true })}
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-semibold"
          style={{ color: "var(--color-ink)" }}
        >
          Message (arrival dates, moorage type, questions)
        </label>
        <textarea
          id="message"
          rows={5}
          className={`${fieldClass} ${focusRing} resize-none`}
          style={fieldStyle}
          {...register("message")}
        />
      </div>

      {/* Disclaimer */}
      <p
        className="rounded-sm p-4 text-sm italic leading-relaxed"
        style={{
          backgroundColor: "var(--color-mist)",
          color: "var(--color-slate)",
          border: "1px solid var(--color-border)",
        }}
      >
        This is a reservation request form only. All requests are pending
        Marina management approval. Reservations are accepted on a first
        come, first served basis, dependent on availability. Due to very high
        demand, only those we can accommodate will be contacted.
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
            Send Reservation Request
          </>
        )}
      </button>
    </form>
  );
}

export default function ReservationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Moorage Reservations"
        title="Reserve Your Moorage in Comox, BC"
        subtitle="Welcome both permanent and visiting vessels. Book online via Swift Harbour or send us your details below."
      />

      <section
        className="py-20"
        style={{ backgroundColor: "var(--color-sand)" }}
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">

          {/* Swift Harbour */}
          <div
            className="mb-14 rounded-lg p-8 text-center shadow-sm"
            style={{
              backgroundColor: "var(--color-white)",
              border: "1px solid var(--color-border)",
            }}
          >
            <p
              className="mb-2 text-sm font-semibold uppercase tracking-widest"
              style={{ color: "var(--color-amber)" }}
            >
              Fastest Way to Book
            </p>
            <h2
              className="mb-4 text-2xl"
              style={{ color: "var(--color-navy)" }}
            >
              Reserve Online via Swift Harbour
            </h2>
            <p
              className="mx-auto mb-6 max-w-md text-base"
              style={{ color: "var(--color-slate)" }}
            >
              We encourage visitors to quickly request moorage online using our
              Swift Harbour booking system.
            </p>
            <Button
              href="https://swiftharbour.com"
              variant="primary"
              size="lg"
              external
            >
              Request Moorage via Swift Harbour
            </Button>
            <p
              className="mt-3 text-xs"
              style={{ color: "var(--color-stone)" }}
            >
              Powered by Swift Harbour
            </p>
          </div>

          {/* Divider */}
          <div className="mb-14 flex items-center gap-4">
            <div
              className="flex-1 border-t"
              style={{ borderColor: "var(--color-border)" }}
            />
            <p
              className="text-sm font-medium"
              style={{ color: "var(--color-stone)" }}
            >
              Or fill out the form below
            </p>
            <div
              className="flex-1 border-t"
              style={{ borderColor: "var(--color-border)" }}
            />
          </div>

          {/* Manual form */}
          <div className="mb-6">
            <p
              className="mb-1 text-base"
              style={{ color: "var(--color-slate)" }}
            >
              Alternatively, complete the form below or call{" "}
              <a
                href="tel:+12503392930"
                className="font-semibold"
                style={{ color: "var(--color-sky)" }}
              >
                250-339-2930
              </a>
              .
            </p>
          </div>

          <ReservationForm />

          <div className="mt-10 text-center">
            <p className="text-sm" style={{ color: "var(--color-stone)" }}>
              Not sure what size slip you need?{" "}
              <a href="/rates" style={{ color: "var(--color-sky)" }}>
                View our rates
              </a>{" "}
              for vessel length breakdowns.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
