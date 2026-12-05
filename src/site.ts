// Settings the pages share. The waitlist is MailerLite's embedded form "tahti.today waitlist", which
// adds people to the group "Tahti waitlist" with double opt-in (KLU-287). Without `waitlist.action`
// the button opens an email to `contactEmail` instead.
export const site = {
  name: "Tahti",
  tagline: "Decide your day before it decides you.",
  description:
    "Tahti is a calm, native daily planner for Mac, iPhone and iPad: your calendar, tasks and notes in one place, keyboard-first, private by default, and open to your AI agents.",
  contactEmail: "hello@tahti.today",
  cloudMCP: "https://tahti.dmuko.app/mcp",
  waitlist: {
    // MailerLite's subscribe endpoint for the form (account 2848374, form 206018879559829439).
    action: "https://assets.mailerlite.com/jsonp/2848374/forms/206018879559829439/subscribe",
    // The name MailerLite expects for the email field.
    emailField: "fields[email]",
  },
} as const;
