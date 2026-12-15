// v0.7.1 — 2026-12-13 — single source of truth for site identity + SEO constants.
// localwithlance.com is the canonical domain; homesbylance.com 301s to it.
export const SITE_URL = "https://localwithlance.com";
export const SITE_HOST = "localwithlance.com";
export const SITE_VERSION = "v0.7.6";
export const SITE_BUILD_DATE = "2026-12-15";

/** IndexNow key — public by design (also served at /<key>.txt). */
export const INDEXNOW_KEY = "3019f8cd4c59ab48a5a98f71b4394185";

export const GOOGLE_BUSINESS_URL = "https://maps.app.goo.gl/kw4itVrqigQPUJSq6";
export const YOUTUBE_URL = "https://www.youtube.com/@LocalwithLance";
export const PHONE_E164 = "+18018605225";
export const PHONE_DISPLAY = "(801) 860-5225";

export const BROKERAGE = "Jason Mitchell Real Estate Utah LLC";

/** Cities served — used in RealEstateAgent schema and llms.txt. */
export const SERVICE_AREAS = [
  "Traverse Mountain, Lehi, UT",
  "Lehi, UT",
  "Saratoga Springs, UT",
  "Eagle Mountain, UT",
  "Draper, UT",
  "Herriman, UT",
  "Mapleton, UT",
  "Logan, UT",
  "Tooele, UT",
  "Grantsville, UT",
  "Stansbury Park, UT",
  "Utah County, UT",
  "Salt Lake County, UT",
  "Tooele County, UT",
  "Cache County, UT",
  "Utah",
];
