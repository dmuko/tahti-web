// Settings the pages share. The waitlist provider isn't chosen yet (KLU-287): until `waitlist.action`
// is set, the form opens an email to `contactEmail` instead of posting.
export const site = {
  name: "Tahti",
  tagline: "Decide your day before it decides you.",
  description:
    "Tahti is a calm, native daily planner for Mac, iPhone and iPad: your calendar, tasks and notes in one place, keyboard-first, private by default, and open to your AI agents.",
  contactEmail: "hello@tahti.today",
  cloudMCP: "https://tahti.dmuko.app/mcp",
  waitlist: {
    // The provider's form endpoint, e.g. a MailerLite or Buttondown form URL; empty until chosen.
    action: "",
    // The name the provider expects for the email field.
    emailField: "email",
  },
} as const;
