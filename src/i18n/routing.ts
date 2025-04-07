import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ["en", "et"],

  // Used when no locale matches
  defaultLocale: "en",

  // Don't show the default locale in the URL
  localePrefix: "as-needed",
});
