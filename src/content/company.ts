import type { Localized } from "./types";

const PRIMARY_PHONE = "+919825077622";

const RUSSIA = { ru: "Россия", en: "Russia" } satisfies Localized;
const INDIA = { ru: "Индия", en: "India" } satisfies Localized;

export const company = {
  brand: { ru: "Вкусы Индии", en: "VKUS India" } satisfies Localized,
  tagline: { ru: "Лучшее для вас", en: "The best for you" } satisfies Localized,

  /** Every listed number opens a WhatsApp chat; only `callPhone` dials. */
  phones: [
    { display: "+91 98250 77622", href: "https://wa.me/919825077622", country: INDIA },
    { display: "+91 81977 77533", href: "https://wa.me/918197777533", country: INDIA },
    { display: "+7 925 500 12 54", href: "https://wa.me/79255001254", country: RUSSIA },
  ],
  /** Number behind the "call" buttons. */
  callPhone: { display: "+91 98250 77622", href: `tel:${PRIMARY_PHONE}` },
  whatsappUrl: `https://wa.me/${PRIMARY_PHONE.slice(1)}`,

  /** Main address first: it is the one used where only a single email fits. */
  emails: ["info@vkusindia.com", "vkusindiafoods@gmail.com"],
  email: "info@vkusindia.com",

  /** Registered (Moscow) office: legal details, privacy policy and structured data. */
  address: {
    city: { ru: "Москва", en: "Moscow" } satisfies Localized,
    country: RUSSIA,
    countryCode: "RU",
    full: {
      ru: "117342, Россия, г. Москва, вн. тер. г. муниципальный округ Коньково, ул. Бутлерова, д. 17Б",
      en: "117342, Russia, Moscow, intra-city municipal district of Konkovo, 17B Butlerova Street",
    } satisfies Localized,
    street: {
      ru: "ул. Бутлерова, д. 17Б",
      en: "17B Butlerova Street",
    } satisfies Localized,
  },

} as const;


/** Phone numbers grouped by country, India first. */
export const phoneGroups = [INDIA, RUSSIA].map((country) => ({
  country,
  phones: company.phones.filter((phone) => phone.country === country),
}));

/** Offices as shown publicly: city and region only. */
export const offices = [
  { country: RUSSIA, place: { ru: "Москва, Россия", en: "Moscow, Russia" } satisfies Localized },
  { country: INDIA, place: { ru: "Раджкот, Гуджарат", en: "Rajkot, Gujarat" } satisfies Localized },
] as const;

export function whatsappLink(text?: string) {
  return text ? `${company.whatsappUrl}?text=${encodeURIComponent(text)}` : company.whatsappUrl;
}
