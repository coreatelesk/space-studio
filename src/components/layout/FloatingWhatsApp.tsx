"use client";

import { useEffect, useState } from "react";
import { STUDIO_CONFIG, buildWhatsAppClickToChatUrl } from "@/config/studio";
import { cn } from "@/lib/cn";

export function FloatingWhatsApp() {
  const [isInputFocusedOnMobile, setIsInputFocusedOnMobile] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);

  useEffect(() => {
    const updateHeroVisibility = () => {
      const hero = document.getElementById("hero");
      if (!hero) {
        setIsPastHero(true);
        return;
      }
      setIsPastHero(
        hero.getBoundingClientRect().bottom <=
          Math.min(window.innerHeight * 0.4, 320),
      );
    };

    updateHeroVisibility();
    window.addEventListener("scroll", updateHeroVisibility, { passive: true });
    window.addEventListener("resize", updateHeroVisibility, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateHeroVisibility);
      window.removeEventListener("resize", updateHeroVisibility);
    };
  }, []);

  useEffect(() => {
    const handleFocusIn = (event: FocusEvent) => {
      if (window.innerWidth >= 768) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        setIsInputFocusedOnMobile(true);
      }
    };

    const handleFocusOut = () => {
      setIsInputFocusedOnMobile(false);
    };

    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("focusout", handleFocusOut);

    return () => {
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("focusout", handleFocusOut);
    };
  }, []);

  const href = buildWhatsAppClickToChatUrl(STUDIO_CONFIG.whatsapp.defaultGreeting);
  const isVisible = isPastHero && !isInputFocusedOnMobile;

  return (
    <div
      className={cn(
        "fixed right-4 bottom-4 z-40 transition-all duration-300 motion-reduce:transition-none sm:right-7 sm:bottom-7",
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with The Space Studio on WhatsApp"
        tabIndex={isVisible ? 0 : -1}
        className="group relative flex items-center gap-0 rounded-xl border border-white/30 bg-botanical p-3.5 text-white shadow-xl transition-all duration-300 hover:gap-2.5 hover:bg-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss sm:p-4 sm:hover:px-5"
      >
        <svg
          className="h-6 w-6 shrink-0 sm:h-7 sm:w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.6-4.2A8.5 8.5 0 1 1 20.5 11.5Z" />
          <path d="M9.5 8.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.3.1.5-.1.7l-.5.6c-.1.1-.1.3 0 .5.4.8 1.2 1.6 2 2 .2.1.4.1.5 0l.6-.5c.2-.2.4-.2.7-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.6.3-1.7.5-3.4-.3-1.8-.8-3.6-2.6-4.4-4.4-.8-1.7-.6-2.8-.3-3.4Z" />
        </svg>

        <span className="max-w-0 overflow-hidden whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em] opacity-0 transition-all duration-300 group-hover:max-w-[120px] group-hover:opacity-100 group-focus-visible:max-w-[120px] group-focus-visible:opacity-100">
          Chat with us
        </span>
      </a>
    </div>
  );
}
