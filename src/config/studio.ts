export interface StudioWhatsAppConfig {
  /**
   * Configure the studio's E.164 WhatsApp digits without '+' or spaces
   * once supplied (e.g. "9198XXXXXXXX"). Leave empty until verified.
   */
  phoneNumber: string;
  defaultGreeting: string;
}

export const STUDIO_CONFIG = {
  name: "THE SPACE STUDIO",
  monogram: "SS",
  tagline: "Spaces that feel like you.",
  emailPlaceholder: "hello@thespacestudio.example",
  phonePlaceholder: "[ Studio Phone Pending ]",
  addressPlaceholder: "[ Studio Address Pending — Mumbai / Bengaluru / Pune ]",
  whatsapp: {
    phoneNumber: process.env.NEXT_PUBLIC_STUDIO_WHATSAPP_NUMBER ?? "",
    defaultGreeting:
      "Hello THE SPACE STUDIO, I would like to discuss a spatial design project.",
  } satisfies StudioWhatsAppConfig,
  aboutSequence: {
    /**
     * Dedicated directory for About section scroll-scrub frames.
     * Set frameCount > 0 once sequential frames are placed in public/frames/about/.
     */
    basePath: "/frames/about",
    framePrefix: "about_",
    frameExtension: ".jpg",
    frameCount: 0,
    fallbackStillPath: "/frames/frames1/frames1_0120.jpg",
  },
} as const;

export function getConfiguredWhatsAppDigits(): string {
  return STUDIO_CONFIG.whatsapp.phoneNumber.replace(/\D/g, "");
}

export function hasConfiguredWhatsAppNumber(): boolean {
  return getConfiguredWhatsAppDigits().length >= 8;
}

export function buildWhatsAppClickToChatUrl(message: string): string {
  const digits = getConfiguredWhatsAppDigits();
  const encodedMessage = encodeURIComponent(message);
  if (digits.length > 0) {
    return `https://wa.me/${digits}?text=${encodedMessage}`;
  }
  return `https://wa.me/?text=${encodedMessage}`;
}
