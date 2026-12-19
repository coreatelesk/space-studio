"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { STUDIO_CONFIG } from "@/config/studio";
import { cn } from "@/lib/cn";
import { createGsapContext, gsap, prefersReducedMotion } from "@/lib/gsap";

const PROJECT_TYPES = [
  "Full Home Interiors",
  "Single Room Design",
  "Kitchen & Wardrobe",
  "Renovation",
  "Commercial Interiors",
] as const;

const CITY_LOCALITIES: Record<string, readonly string[]> = {
  Mumbai: [
    "Bandra West",
    "Worli",
    "Juhu",
    "Lower Parel",
    "Powai",
    "South Mumbai",
    "Andheri / Goregaon",
    "Other Locality in Mumbai",
  ],
  Bengaluru: [
    "Indiranagar",
    "Koramangala",
    "Sadashivanagar",
    "Whitefield",
    "Jayanagar",
    "HSR Layout",
    "Hebbal",
    "Other Locality in Bengaluru",
  ],
  Pune: [
    "Koregaon Park",
    "Kalyani Nagar",
    "Baner / Balewadi",
    "Viman Nagar",
    "Aundh",
    "Kothrud",
    "Other Locality in Pune",
  ],
  "Delhi NCR": [
    "South Delhi",
    "Gurugram — DLF / Golf Course Rd",
    "Noida",
    "Vasant Vihar / Chanakyapuri",
    "Other Locality in Delhi NCR",
  ],
  Hyderabad: [
    "Jubilee Hills",
    "Banjara Hills",
    "Gachibowli / Financial District",
    "Kokapet",
    "Other Locality in Hyderabad",
  ],
  Chennai: [
    "Boat Club / Poes Garden",
    "Adyar",
    "Besant Nagar",
    "Anna Nagar",
    "Other Locality in Chennai",
  ],
  "Other Indian City": [
    "Central / Prime Residential",
    "Suburban / New Development",
    "Commercial District",
  ],
};

const CITIES = Object.keys(CITY_LOCALITIES);

const BUDGET_OPTIONS = [
  "Below ₹10 Lakh",
  "₹10–20 Lakh",
  "₹20–40 Lakh",
  "₹40–75 Lakh",
  "₹75 Lakh–₹1 Crore",
  "Above ₹1 Crore",
  "Not Decided Yet",
] as const;

const TIMELINE_OPTIONS = [
  "Immediately",
  "Within 1–3 Months",
  "Within 3–6 Months",
  "Just Exploring",
] as const;

const STEP_META = [
  { number: 1, title: "Type of Project", question: "What would you like us to design?" },
  { number: 2, title: "Property Location", question: "Where is your space located?" },
  { number: 3, title: "Budget & Timeline", question: "Share your budget range and timeline." },
  { number: 4, title: "Your Details", question: "How can our studio reach you?" },
] as const;

type StepNumber = 1 | 2 | 3 | 4;

interface StepErrors {
  projectType?: string;
  city?: string;
  locality?: string;
  budget?: string;
  timeline?: string;
  fullName?: string;
  phone?: string;
  email?: string;
}

function isValidIndianPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) {
    return /^[6-9]\d{9}$/.test(digits);
  }
  if (digits.length === 12 && digits.startsWith("91")) {
    return /^[6-9]\d{9}$/.test(digits.slice(2));
  }
  return false;
}

interface EditorialSelectProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  options: readonly string[];
  disabled?: boolean;
  error?: string;
  onChange: (value: string) => void;
}

function EditorialSelect({
  id,
  label,
  placeholder,
  value,
  options,
  disabled = false,
  error,
  onChange,
}: EditorialSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative">
      <label
        htmlFor={id}
        className="block text-[10px] font-medium uppercase tracking-[0.22em] text-moss"
      >
        {label}
      </label>

      <button
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        className={cn(
          "mt-2 flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3.5 text-left text-sm transition-colors duration-200",
          disabled
            ? "cursor-not-allowed border-white/10 bg-white/5 text-sage/40"
            : isOpen
              ? "cursor-pointer border-moss bg-white/10 text-white"
              : "cursor-pointer border-white/20 bg-white/5 text-white hover:border-moss/70",
        )}
      >
        <span className={cn("truncate", !value && "text-sage/60")}>
          {value || placeholder}
        </span>
        <svg
          className={cn(
            "h-4 w-4 shrink-0 text-moss transition-transform duration-200",
            isOpen && "rotate-180",
          )}
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M5 7.5L10 12.5L15 7.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {isOpen ? (
        <ul
          role="listbox"
          aria-labelledby={id}
          className="absolute z-30 mt-2 max-h-60 w-full overflow-y-auto rounded-lg border border-white/20 bg-[#12332b] p-1.5 shadow-xl"
        >
          {options.map((option) => {
            const isSelected = option === value;
            return (
              <li key={option} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(option);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between rounded-md px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer",
                    isSelected
                      ? "bg-chalk font-medium text-botanical"
                      : "text-chalk hover:bg-white/10",
                  )}
                >
                  <span>{option}</span>
                  {isSelected ? (
                    <span aria-hidden="true" className="text-xs text-botanical">
                      ✓
                    </span>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}

      {error ? (
        <p className="mt-1.5 text-xs text-moss" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function EnquiryForm() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepPanelRef = useRef<HTMLDivElement>(null);
  const autoAdvanceTimerRef = useRef<number | null>(null);

  const [step, setStep] = useState<StepNumber>(1);
  const [projectType, setProjectType] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [locality, setLocality] = useState<string>("");
  const [budget, setBudget] = useState<string>("");
  const [timeline, setTimeline] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [website, setWebsite] = useState<string>(""); // honeypot

  const [errors, setErrors] = useState<StepErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) {
      return;
    }

    const ctx = createGsapContext(sectionRef, () => {
      gsap.from("[data-enquiry-reveal]", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!stepPanelRef.current || prefersReducedMotion()) {
      return;
    }

    gsap.fromTo(
      stepPanelRef.current,
      { opacity: 0, y: 10 },
      {
        opacity: 1,
        y: 0,
        duration: 0.35,
        ease: "power2.out",
        clearProps: "transform,opacity",
      },
    );
  }, [step, isSubmitted]);

  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current !== null) {
        window.clearTimeout(autoAdvanceTimerRef.current);
      }
    };
  }, []);

  const clearError = (field: keyof StepErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const scheduleAutoAdvance = (targetStep: StepNumber, delayMs = 240) => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
    }
    autoAdvanceTimerRef.current = window.setTimeout(() => {
      setStep(targetStep);
      autoAdvanceTimerRef.current = null;
    }, delayMs);
  };

  const validateFinalStep = (): StepErrors => {
    const nextErrors: StepErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!isValidIndianPhone(phone.trim())) {
      nextErrors.phone =
        "Please enter a valid 10-digit Indian phone number (+91).";
    }
    if (
      email.trim().length > 0 &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      nextErrors.email = "Please enter a valid email address.";
    }
    return nextErrors;
  };

  const maxReachableStep: StepNumber = !projectType
    ? 1
    : !city || !locality
      ? 2
      : !budget || !timeline
        ? 3
        : 4;

  const handleStepJump = (targetStep: StepNumber) => {
    if (targetStep > maxReachableStep) return;
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    setErrors({});
    setSubmitError(null);
    setStep(targetStep);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const stepErrors = validateFinalStep();
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectType,
          city,
          locality,
          budget,
          timeline,
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          website,
        }),
      });

      const payload = (await response.json()) as { error?: string; ok?: boolean };
      if (!response.ok) {
        setSubmitError(
          payload.error ?? "Unable to submit your enquiry. Please try again.",
        );
        return;
      }

      setIsSubmitted(true);
    } catch {
      setSubmitError(
        "Network error while sending your enquiry. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setProjectType("");
    setCity("");
    setLocality("");
    setBudget("");
    setTimeline("");
    setFullName("");
    setPhone("");
    setEmail("");
    setWebsite("");
    setErrors({});
    setSubmitError(null);
    setIsSubmitted(false);
  };

  const currentMeta = STEP_META[step - 1];
  const availableLocalities = city ? (CITY_LOCALITIES[city] ?? []) : [];

  return (
    <Section id="contact" tone="chalk">
      <div ref={sectionRef}>
        <Container className="max-w-[1440px]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: Introduction */}
            <div data-enquiry-reveal className="lg:col-span-5">
              <div className="max-w-2xl">
                <p className="mb-4 text-[10.5px] font-medium uppercase tracking-[0.26em] text-botanical sm:text-[11px]">
                  LET&apos;S CONNECT
                </p>
                <h2 className="font-serif text-[clamp(1.875rem,4.2vw,3rem)] leading-[1.12] font-normal tracking-[-0.015em] text-balance text-charcoal">
                  A space worth imagining.
                  <br />
                  A conversation worth starting.
                </h2>
                <p className="mt-4 text-[clamp(0.9375rem,1.4vw,1rem)] leading-relaxed text-charcoal-muted sm:mt-5">
                  Tell us what you have in mind. We&apos;d love to understand your
                  vision and explore what&apos;s possible together.
                </p>
              </div>
            </div>

            {/* Right Column: Brand Green Multi-Step Enquiry Card */}
            <div data-enquiry-reveal className="lg:col-span-7">
              {isSubmitted ? (
                <div
                  ref={stepPanelRef}
                  role="status"
                  className="rounded-xl bg-botanical px-5 py-8 text-chalk sm:p-10"
                >
                  <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-moss">
                    Enquiry Received
                  </p>
                  <h3 className="mt-3 font-serif text-2xl font-normal text-white sm:text-3xl">
                    Thank you, {fullName.trim()}.
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-sage/90">
                    Your project brief has been shared with {STUDIO_CONFIG.name}.
                    We will review your space details and reach out shortly on{" "}
                    <span className="font-medium text-white">
                      {phone.trim()}
                    </span>
                    .
                  </p>

                  <dl className="mt-8 grid grid-cols-1 gap-4 border-y border-white/15 py-6 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.2em] text-sage/75">
                        Project Type
                      </dt>
                      <dd className="mt-1 font-medium text-white">
                        {projectType}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.2em] text-sage/75">
                        Location
                      </dt>
                      <dd className="mt-1 font-medium text-white">
                        {locality}, {city}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.2em] text-sage/75">
                        Budget
                      </dt>
                      <dd className="mt-1 font-medium text-white">
                        {budget}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.2em] text-sage/75">
                        Timeline
                      </dt>
                      <dd className="mt-1 font-medium text-white">
                        {timeline}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7">
                    <Button
                      type="button"
                      variant="inverted"
                      onClick={handleReset}
                      className="bg-chalk text-botanical border-chalk hover:bg-moss hover:border-moss hover:text-charcoal"
                    >
                      Submit Another Enquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-xl bg-botanical px-5 py-7 text-chalk sm:p-10"
                >
                  {/* Honeypot field for spam protection */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="enquiry-website">Website</label>
                    <input
                      id="enquiry-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  {/* Interconnected 4-Step Interactive Chips */}
                  <div className="border-b border-white/15 pb-6">
                    <div
                      role="navigation"
                      aria-label="Enquiry steps"
                      className="flex items-center"
                    >
                      {STEP_META.map((item, idx) => {
                        const stepNum = item.number as StepNumber;
                        const isActive = step === stepNum;
                        const isReachable = stepNum <= maxReachableStep;
                        const isCompleted = stepNum < maxReachableStep;
                        const lineFilled = stepNum < maxReachableStep;

                        return (
                          <div
                            key={item.number}
                            className={cn(
                              "flex items-center",
                              idx < STEP_META.length - 1 && "flex-1",
                            )}
                          >
                            <button
                              type="button"
                              disabled={!isReachable}
                              onClick={() => handleStepJump(stepNum)}
                              aria-current={isActive ? "step" : undefined}
                              aria-label={`Step ${item.number}: ${item.title}`}
                              className={cn(
                                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-medium tabular-nums transition-all duration-200 sm:h-9 sm:w-9",
                                isActive
                                  ? "border-chalk bg-chalk font-semibold text-botanical"
                                  : isCompleted || isReachable
                                    ? "cursor-pointer border-moss/70 bg-white/15 text-white hover:bg-white/25"
                                    : "cursor-not-allowed border-white/15 bg-transparent text-sage/45",
                              )}
                            >
                              {item.number}
                            </button>

                            {idx < STEP_META.length - 1 ? (
                              <span
                                aria-hidden="true"
                                className={cn(
                                  "mx-2 h-px flex-1 transition-colors duration-300 sm:mx-3",
                                  lineFilled ? "bg-moss/70" : "bg-white/15",
                                )}
                              />
                            ) : null}
                          </div>
                        );
                      })}
                    </div>

                    <h3 className="mt-5 font-serif text-[clamp(1.3125rem,2.5vw,1.5rem)] font-normal text-white">
                      {currentMeta.question}
                    </h3>
                  </div>

                  {/* Single Question Step Area */}
                  <div ref={stepPanelRef} className="py-7">
                    {step === 1 && (
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {PROJECT_TYPES.map((option) => {
                          const selected = projectType === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => {
                                setProjectType(option);
                                clearError("projectType");
                                scheduleAutoAdvance(2);
                              }}
                              className={cn(
                                "flex min-h-[52px] items-center justify-between rounded-lg border px-4 py-3.5 text-left text-[15px] transition-colors duration-200 cursor-pointer sm:text-sm",
                                selected
                                  ? "border-chalk bg-chalk font-medium text-botanical"
                                  : "border-white/20 bg-white/5 text-chalk hover:border-moss/70 hover:bg-white/10",
                              )}
                            >
                              <span>{option}</span>
                              <span
                                aria-hidden="true"
                                className={cn(
                                  "h-2 w-2 rounded-full transition-colors",
                                  selected ? "bg-botanical" : "bg-white/30",
                                )}
                              />
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {step === 2 && (
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <EditorialSelect
                          id="enquiry-city"
                          label="City *"
                          placeholder="Select your city"
                          value={city}
                          options={CITIES}
                          error={errors.city}
                          onChange={(nextCity) => {
                            setCity(nextCity);
                            setLocality("");
                            clearError("city");
                          }}
                        />

                        <EditorialSelect
                          id="enquiry-locality"
                          label="Locality / Area *"
                          placeholder={
                            city ? "Select locality / area" : "Select city first"
                          }
                          value={locality}
                          options={availableLocalities}
                          disabled={!city}
                          error={errors.locality}
                          onChange={(nextLocality) => {
                            setLocality(nextLocality);
                            clearError("locality");
                            if (city && nextLocality) {
                              scheduleAutoAdvance(3, 280);
                            }
                          }}
                        />
                      </div>
                    )}

                    {step === 3 && (
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <EditorialSelect
                          id="enquiry-budget"
                          label="Approximate Budget *"
                          placeholder="Select budget range"
                          value={budget}
                          options={BUDGET_OPTIONS}
                          error={errors.budget}
                          onChange={(nextBudget) => {
                            setBudget(nextBudget);
                            clearError("budget");
                            if (nextBudget && timeline) {
                              scheduleAutoAdvance(4, 280);
                            }
                          }}
                        />

                        <EditorialSelect
                          id="enquiry-timeline"
                          label="Project Timeline *"
                          placeholder="Select timeline"
                          value={timeline}
                          options={TIMELINE_OPTIONS}
                          error={errors.timeline}
                          onChange={(nextTimeline) => {
                            setTimeline(nextTimeline);
                            clearError("timeline");
                            if (budget && nextTimeline) {
                              scheduleAutoAdvance(4, 280);
                            }
                          }}
                        />
                      </div>
                    )}

                    {step === 4 && (
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="enquiry-name"
                              className="block text-[10px] font-medium uppercase tracking-[0.22em] text-moss"
                            >
                              Full Name *
                            </label>
                            <input
                              id="enquiry-name"
                              type="text"
                              required
                              value={fullName}
                              onChange={(e) => {
                                setFullName(e.target.value);
                                clearError("fullName");
                              }}
                              placeholder="Your full name"
                              className="mt-2 min-h-[44px] w-full border-b border-white/25 bg-transparent py-2.5 text-base text-white placeholder:text-sage/50 focus:border-moss focus:outline-none sm:text-sm"
                            />
                            {errors.fullName ? (
                              <p className="mt-1.5 text-xs text-moss" role="alert">
                                {errors.fullName}
                              </p>
                            ) : null}
                          </div>

                          <div>
                            <label
                              htmlFor="enquiry-phone"
                              className="block text-[10px] font-medium uppercase tracking-[0.22em] text-moss"
                            >
                              Phone Number (+91) *
                            </label>
                            <input
                              id="enquiry-phone"
                              type="tel"
                              required
                              value={phone}
                              onChange={(e) => {
                                setPhone(e.target.value);
                                clearError("phone");
                              }}
                              placeholder="+91 98765 43210"
                              className="mt-2 min-h-[44px] w-full border-b border-white/25 bg-transparent py-2.5 text-base text-white placeholder:text-sage/50 focus:border-moss focus:outline-none sm:text-sm"
                            />
                            {errors.phone ? (
                              <p className="mt-1.5 text-xs text-moss" role="alert">
                                {errors.phone}
                              </p>
                            ) : null}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="enquiry-email"
                            className="block text-[10px] font-medium uppercase tracking-[0.22em] text-moss"
                          >
                            Email Address (Optional)
                          </label>
                          <input
                            id="enquiry-email"
                            type="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              clearError("email");
                            }}
                            placeholder="name@example.com"
                            className="mt-2 min-h-[44px] w-full border-b border-white/25 bg-transparent py-2.5 text-base text-white placeholder:text-sage/50 focus:border-moss focus:outline-none sm:text-sm"
                          />
                          {errors.email ? (
                            <p className="mt-1.5 text-xs text-moss" role="alert">
                              {errors.email}
                            </p>
                          ) : null}
                        </div>

                        {submitError ? (
                          <div
                            role="alert"
                            className="rounded-lg border border-white/20 bg-forest/70 p-4 text-xs leading-relaxed text-chalk"
                          >
                            {submitError}
                          </div>
                        ) : null}
                      </div>
                    )}
                  </div>

                  {/* Submit Action on Final Step */}
                  {step === 4 ? (
                    <div className="flex justify-end border-t border-white/15 pt-6">
                      <Button
                        type="submit"
                        variant="inverted"
                        disabled={isSubmitting}
                        className="w-full bg-chalk text-botanical border-chalk hover:bg-moss hover:border-moss hover:text-charcoal sm:w-auto"
                      >
                        {isSubmitting ? "Sending..." : "Submit Enquiry"}
                      </Button>
                    </div>
                  ) : null}
                </form>
              )}
            </div>
          </div>
        </Container>
      </div>
    </Section>
  );
}
