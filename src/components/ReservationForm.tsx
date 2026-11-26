"use client";

import { useState, useEffect, useRef } from "react";
import {
  ShieldCheck,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Users,
  Clock,
  Sparkles,
  Sunset,
  Moon,
} from "lucide-react";
import { restaurantConfig } from "@/data/restaurant";

interface FormState {
  date: string;
  guests: string;
  seating: string;
  leadName: string;
  email: string;
  phone: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const BOOKING_WINDOW_DAYS = 30;

const seatingOptions = [
  {
    value: "sunset",
    time: "18:00",
    title: "Sunset Aarti Service",
    note: "Golden hour over the ghats",
    Icon: Sunset,
    receiptLabel: "Sunset Aarti Service · 18:00",
  },
  {
    value: "nocturne",
    time: "21:00",
    title: "Nocturne River Service",
    note: "Candlelit, after the Aarti",
    Icon: Moon,
    receiptLabel: "Nocturne River Service · 21:00",
  },
];

// Local-time YYYY-MM-DD (toISOString() uses UTC and can be a day off in IST mornings)
const toLocalISO = (d: Date) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

const addDays = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
};

const fieldClass = (hasError: boolean) =>
  `w-full bg-surface text-on-surface font-body-md px-4 py-3.5 outline-none border transition-all placeholder:text-on-surface-variant/50 focus:ring-1 ${
    hasError
      ? "border-red-400 focus:border-red-500 focus:ring-red-400/40"
      : "border-surface-container-high hover:border-secondary/40 focus:border-secondary focus:ring-secondary/40"
  }`;

const labelClass =
  "flex items-center gap-1.5 font-label-caps text-xs text-on-surface tracking-[0.2em] uppercase font-semibold";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="flex items-center gap-1.5 text-[11px] text-red-700">
      <AlertCircle className="w-3 h-3 shrink-0" />
      <span>{message}</span>
    </p>
  );
}

export default function ReservationForm() {
  const minDate = toLocalISO(new Date());
  const maxDate = toLocalISO(addDays(BOOKING_WINDOW_DAYS));

  const [formData, setFormData] = useState<FormState>(() => ({
    date: toLocalISO(addDays(7)),
    guests: "2",
    seating: "sunset",
    leadName: "",
    email: "",
    phone: "",
    notes: "",
  }));
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [receipt, setReceipt] = useState<{
    referenceNumber: string;
    leadName: string;
    date: string;
    guests: string;
    seating: string;
  } | null>(null);

  const successRef = useRef<HTMLDivElement>(null);

  // Move focus to the confirmation so screen-reader users hear it
  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};

    if (!formData.date) next.date = "Please choose a date.";
    else if (formData.date < minDate || formData.date > maxDate)
      next.date = `Dates open ${BOOKING_WINDOW_DAYS} days in advance.`;

    if (formData.leadName.trim().length < 2) next.leadName = "Please enter the lead guest's name.";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim()))
      next.email = "Please enter a valid email address.";

    if (formData.phone.trim() && formData.phone.replace(/\D/g, "").length < 7)
      next.phone = "Please enter a valid phone number.";

    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const order: (keyof FormState)[] = ["date", "leadName", "email", "phone"];
      const firstInvalid = order.find((k) => found[k]);
      if (firstInvalid) document.getElementById(`reservation-${firstInvalid}`)?.focus();
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          leadName: formData.leadName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          notes: formData.notes.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to submit request.");

      setReceipt({
        referenceNumber: data.referenceNumber,
        leadName: data.leadName,
        date: data.date,
        guests: data.guests,
        seating: data.seating,
      });
      setStatus("success");
    } catch (err: unknown) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please contact our concierge directly."
      );
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setReceipt(null);
    setErrors({});
    setFormData((prev) => ({ ...prev, leadName: "", email: "", phone: "", notes: "" }));
  };

  const receiptSeating =
    seatingOptions.find((o) => o.value === receipt?.seating)?.receiptLabel ??
    seatingOptions[0].receiptLabel;

  return (
    <section
      className="w-full max-w-7xl mx-auto px-gutter py-space-xl"
      id="booking-monolith"
      aria-label="Table Reservation and Salon Allocation Request"
    >
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4 mb-space-lg">
        <div className="flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-secondary/60" aria-hidden="true" />
          <div className="inline-flex items-center gap-2 font-label-caps text-label-caps text-secondary tracking-[0.3em] uppercase font-semibold">
            <span className="font-serif text-xs">◊</span>
            <span>Protocol &amp; Admissions</span>
          </div>
          <span className="h-px w-10 bg-secondary/60" aria-hidden="true" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-headline-xl text-on-surface tracking-tight">
          Request{" "}
          <span className="italic font-light text-secondary">Salon Allocation</span>
        </h2>
        <p className="font-body-md text-on-surface-variant leading-relaxed font-light">
          {restaurantConfig.policies.advanceBookingWindow}{" "}
          {restaurantConfig.policies.childrenPolicy}
        </p>
      </div>

      {/* Card */}
      <div className="relative max-w-4xl mx-auto bg-surface-container-low p-6 sm:p-8 md:p-12 shadow-2xl border border-surface-container ring-1 ring-secondary/20">
        <div
          className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-secondary to-transparent"
          aria-hidden="true"
        />

        {status === "success" && receipt ? (
          <div
            ref={successRef}
            tabIndex={-1}
            role="status"
            aria-live="polite"
            className="p-8 sm:p-10 bg-surface border border-secondary/40 text-center space-y-6 animate-luxury-fade-in shadow-lg outline-none"
          >
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-surface-container text-secondary border border-secondary/30">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <div className="space-y-1.5">
              <p className="font-label-caps text-xs text-secondary uppercase tracking-[0.28em] font-semibold">
                Allocation Request Logged
              </p>
              <div className="inline-block px-4 py-1.5 border border-dashed border-secondary/50 font-mono text-sm tracking-widest text-on-surface font-semibold">
                REF: {receipt.referenceNumber}
              </div>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl text-on-surface">
              Honored, {receipt.leadName}
            </h3>

            <p className="font-body-md text-on-surface-variant max-w-xl mx-auto leading-relaxed">
              Your inquiry for{" "}
              <strong className="text-on-surface font-semibold">{receipt.guests} Guests</strong> on{" "}
              <strong className="text-on-surface font-semibold">{receipt.date}</strong> (
              {receiptSeating}) has been securely transmitted to the Maître d’Hôtel.
            </p>

            <div className="p-5 bg-surface-container-low text-xs text-on-surface-variant max-w-lg mx-auto border border-surface-container leading-relaxed text-left space-y-1.5">
              <div className="flex items-center gap-1.5 text-secondary font-label-caps uppercase tracking-wider font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Concierge Follow-up Protocol:</span>
              </div>
              <p>
                This is a booking allocation inquiry, not a confirmed reservation. The Maître
                d’Hôtel and Head Sommelier review all seating geometries and will contact your
                private email within four hours to confirm table placement and river transfer
                details.
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="px-7 py-3 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-[0.2em] border border-primary hover:bg-surface-variant hover:text-on-surface transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                Submit Additional Inquiries
              </button>
            </div>
          </div>
        ) : (
          <form className="space-y-7" onSubmit={handleSubmit} noValidate aria-busy={status === "loading"}>
            {/* Step 1: When & who */}
            <div className="space-y-5">
              <div className="flex items-center gap-3 font-label-caps text-[11px] text-secondary tracking-[0.25em] uppercase font-semibold">
                <span className="flex items-center justify-center w-6 h-6 rounded-full border border-secondary/50 font-serif text-xs">
                  1
                </span>
                <span>The Evening</span>
                <span className="h-px flex-1 bg-surface-container-high" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="reservation-date" className={labelClass}>
                    <Calendar className="w-3.5 h-3.5 text-secondary" />
                    <span>Calendar Date</span>
                  </label>
                  <input
                    id="reservation-date"
                    name="date"
                    type="date"
                    min={minDate}
                    max={maxDate}
                    value={formData.date}
                    onChange={handleChange}
                    required
                    aria-invalid={!!errors.date}
                    aria-describedby="reservation-date-hint reservation-date-error"
                    className={fieldClass(!!errors.date)}
                  />
                  <span id="reservation-date-hint" className="font-label-sm text-[11px] text-on-surface-variant block">
                    Releases strictly {BOOKING_WINDOW_DAYS} solar days in advance
                  </span>
                  <FieldError id="reservation-date-error" message={errors.date} />
                </div>

                <div className="space-y-2">
                  <label htmlFor="reservation-guests" className={labelClass}>
                    <Users className="w-3.5 h-3.5 text-secondary" />
                    <span>Guests</span>
                  </label>
                  <select
                    id="reservation-guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                    aria-describedby="reservation-guests-hint"
                    className={`${fieldClass(false)} cursor-pointer`}
                  >
                    <option value="2">Two Guests · Balcony Alcove</option>
                    <option value="4">Four Guests · River Loggia</option>
                    <option value="6">Six Guests · Courtyard Salon</option>
                    <option value="8">Eight Guests · Ahilyabai Haveli</option>
                  </select>
                  <span id="reservation-guests-hint" className="font-label-sm text-[11px] text-on-surface-variant block">
                    Private allocations only
                  </span>
                </div>
              </div>

              {/* Seating as selectable cards */}
              <fieldset className="space-y-2">
                <legend className={`${labelClass} mb-2`}>
                  <Clock className="w-3.5 h-3.5 text-secondary" />
                  <span>Seating Service</span>
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {seatingOptions.map((opt) => (
                    <label key={opt.value} className="relative block cursor-pointer">
                      <input
                        type="radio"
                        name="seating"
                        value={opt.value}
                        checked={formData.seating === opt.value}
                        onChange={handleChange}
                        className="peer sr-only"
                      />
                      <div className="flex items-start gap-3.5 p-4 bg-surface border border-surface-container-high transition-all hover:border-secondary/50 peer-checked:border-secondary peer-checked:bg-surface peer-checked:shadow-md peer-checked:ring-1 peer-checked:ring-secondary/40 peer-focus-visible:ring-2 peer-focus-visible:ring-secondary">
                        <span className="flex items-center justify-center w-10 h-10 shrink-0 rounded-full border border-secondary/40 text-secondary bg-surface-container-low">
                          <opt.Icon className="w-4 h-4" />
                        </span>
                        <span className="space-y-0.5 min-w-0">
                          <span className="block font-serif text-lg text-on-surface leading-tight">
                            {opt.time} · {opt.title}
                          </span>
                          <span className="block text-xs text-on-surface-variant">{opt.note}</span>
                        </span>
                        <span
                          className="ml-auto mt-1 w-4 h-4 shrink-0 rounded-full border border-secondary/60 flex items-center justify-center peer-checked:bg-secondary"
                          aria-hidden="true"
                        >
                          {formData.seating === opt.value && (
                            <span className="w-2 h-2 rounded-full bg-secondary" />
                          )}
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
                <p className="font-label-sm text-[11px] text-on-surface-variant">
                  Approx. 3-hour sequence duration
                </p>
              </fieldset>
            </div>

            {/* Step 2: Contact */}
            <div className="space-y-5">
              <div className="flex items-center gap-3 font-label-caps text-[11px] text-secondary tracking-[0.25em] uppercase font-semibold">
                <span className="flex items-center justify-center w-6 h-6 rounded-full border border-secondary/50 font-serif text-xs">
                  2
                </span>
                <span>The Host</span>
                <span className="h-px flex-1 bg-surface-container-high" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="space-y-2">
                  <label htmlFor="reservation-leadName" className="block font-label-caps text-xs text-on-surface tracking-[0.2em] uppercase font-semibold">
                    Convivial Lead Name <span className="text-secondary">*</span>
                  </label>
                  <input
                    id="reservation-leadName"
                    name="leadName"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Lady Genevieve Vance"
                    value={formData.leadName}
                    onChange={handleChange}
                    required
                    aria-invalid={!!errors.leadName}
                    aria-describedby="reservation-leadName-error"
                    className={fieldClass(!!errors.leadName)}
                  />
                  <FieldError id="reservation-leadName-error" message={errors.leadName} />
                </div>

                <div className="space-y-2">
                  <label htmlFor="reservation-email" className="block font-label-caps text-xs text-on-surface tracking-[0.2em] uppercase font-semibold">
                    Private Concierge Email <span className="text-secondary">*</span>
                  </label>
                  <input
                    id="reservation-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="concierge@vance-estate.ch"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    aria-invalid={!!errors.email}
                    aria-describedby="reservation-email-error"
                    className={fieldClass(!!errors.email)}
                  />
                  <FieldError id="reservation-email-error" message={errors.email} />
                </div>

                <div className="space-y-2">
                  <label htmlFor="reservation-phone" className="block font-label-caps text-xs text-on-surface tracking-[0.2em] uppercase font-semibold">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="reservation-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    aria-invalid={!!errors.phone}
                    aria-describedby="reservation-phone-error"
                    className={fieldClass(!!errors.phone)}
                  />
                  <FieldError id="reservation-phone-error" message={errors.phone} />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="reservation-notes" className="block font-label-caps text-xs text-on-surface tracking-[0.2em] uppercase font-semibold">
                  Sartorial &amp; Dietary Notes
                </label>
                <textarea
                  id="reservation-notes"
                  name="notes"
                  rows={3}
                  placeholder="Special dietary provisos, cellar vintage preferences, or anniversary mentions..."
                  value={formData.notes}
                  onChange={handleChange}
                  className={`${fieldClass(false)} resize-none`}
                />
              </div>
            </div>

            {/* Server error */}
            {status === "error" && (
              <div
                role="alert"
                className="p-4 bg-red-50/80 border border-red-200 text-red-900 text-xs flex items-center gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Submit */}
            <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-surface-container">
              <div className="flex items-center gap-2 font-label-sm text-xs text-on-surface-variant">
                <ShieldCheck className="w-4 h-4 text-secondary shrink-0" />
                <span>Guaranteed strictly confidential reservation handling</span>
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="group w-full sm:w-auto px-10 py-4 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-[0.25em] border border-primary shadow-md transition-all duration-300 hover:bg-surface-variant hover:text-on-surface hover:border-secondary/50 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container-low"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-secondary" />
                    <span>Transmitting Folio...</span>
                  </>
                ) : (
                  <>
                    <span className="text-secondary font-serif text-sm">◊</span>
                    <span>Submit Table Request</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}