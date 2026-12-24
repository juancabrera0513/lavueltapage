// Single place for every external link and contact address on the site.

export const CONTACT_EMAIL = "contact@lavueltalabs.com";

export const STOP_PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.domiwebsites.stopgame";

export const BIBLE_PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.juanp.quiensoybiblia";

// DiskoVolt community links. Leave a value as null until the page is live:
// the button for it stays hidden, and the "notify me" email button is shown instead.
export const DISKOVOLT_LINKS = {
  wishlist: null, // e.g. "https://store.steampowered.com/app/..."
  discord: null, // e.g. "https://discord.gg/..."
  kickstarter: null // e.g. "https://www.kickstarter.com/projects/..."
};

export function mailto(subject) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}
