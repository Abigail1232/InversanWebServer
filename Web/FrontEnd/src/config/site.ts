const defaultSiteUrl = import.meta.env.DEV
  ? "http://localhost:5000"
  : "https://grupoinversan.com";

export const PUBLIC_SITE_URL = (
  import.meta.env.VITE_PUBLIC_SITE_URL?.trim() || defaultSiteUrl
).replace(/\/+$/, "");

export const WHATSAPP_URL = "https://wa.me/50495240039";
export const CONTACT_PHONE = "+50495240039";
