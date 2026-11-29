export const BRAND = {
  name: "Firstlight",
  descriptor: "Campus careers",
  tagline: "Your Career. Your Opportunities. Your Future.",
} as const;

// Set this to a verified address once confirmed (see roadmap.md Phase 3).
// While null the Contact page shows an honest "not yet available" message.
// Once set, it renders a mailto button with the address displayed.
export const CONTACT_EMAIL: string | null = null;
