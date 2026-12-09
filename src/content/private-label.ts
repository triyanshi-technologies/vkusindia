import type { Locale } from "@/i18n/config";

/**
 * Private label page copy. Claims are kept to what the site already states elsewhere
 * (process, COA, HDPE bulk bags, certificates, offices) - no MOQ and no samples promise.
 */

/**
 * DEMO: the retail formats are placeholders until the team confirms which packs they offer.
 * Only `bulk` (300-micron HDPE, powder 25 kg / cubes 35 kg) is confirmed by the process data.
 */
export const PACKAGING_IDS = ["pouch", "jar", "carton", "bulk"] as const;
export type PackagingId = (typeof PACKAGING_IDS)[number];

interface PrivateLabelCopy {
  eyebrow: string;
  title: string;
  intro: string;
  cta: string;
  productsEyebrow: string;
  productsTitle: string;
  productsText: string;
  stepsEyebrow: string;
  stepsTitle: string;
  steps: { title: string; text: string }[];
  packagingEyebrow: string;
  packagingTitle: string;
  packagingText: string;
  packaging: Record<PackagingId, { title: string; text: string }>;
  whyEyebrow: string;
  whyTitle: string;
  why: { title: string; text: string; link?: { label: string; path: string } }[];
  formTitle: string;
  formText: string;
  form: {
    company: string;
    companyPlaceholder: string;
    brand: string;
    brandPlaceholder: string;
    product: string;
    anyProduct: string;
    packaging: string;
    anyPackaging: string;
  };
}

export const privateLabel: Record<Locale, PrivateLabelCopy> = {
  ru: {
    eyebrow: "Собственная торговая марка",
    title: "Цикорий под вашей маркой",
    intro:
      "Поставляем весь ассортимент цикория из Индии для выпуска под вашей торговой маркой: от кубиков и порошка до жидкого экстракта. Расскажите о продукте и упаковке - мы подготовим предложение.",
    cta: "Обсудить проект",
    productsEyebrow: "Ассортимент",
    productsTitle: "Что можно выпустить под вашей маркой",
    productsText: "Для выпуска под вашей маркой доступна вся продукция из нашего каталога.",
    stepsEyebrow: "Как мы работаем",
    stepsTitle: "От запроса до отгрузки",
    steps: [
      { title: "Запрос", text: "Вы сообщаете продукт, объём и страну поставки через форму или по телефону." },
      { title: "Продукт и упаковка", text: "Согласуем спецификацию продукта, формат упаковки и маркировку под вашу марку." },
      { title: "Производство и контроль", text: "Производство, лабораторный анализ (COA) и упаковка." },
      { title: "Документы и отгрузка", text: "Готовим документы и отгружаем покупателям в России и за рубежом." },
    ],
    packagingEyebrow: "Упаковка",
    packagingTitle: "Форматы упаковки",
    packagingText: "Подберём формат под ваш канал продаж - от розничной полки до производства.",
    packaging: {
      pouch: { title: "Дой-пак", text: "Пакет с зип-замком для молотого и растворимого цикория." },
      jar: { title: "Банка", text: "Стеклянная или жестяная банка для растворимого цикория." },
      carton: { title: "Картонная коробка", text: "Коробка с внутренним пакетом для розничной продажи." },
      bulk: { title: "Мешки HDPE", text: "Мешки HDPE 300 мкм: порошок 25 кг, кубики 35 кг." },
    },
    whyEyebrow: "Почему мы",
    whyTitle: "Почему «Вкусы Индии»",
    why: [
      {
        title: "Контроль от семян до отгрузки",
        text: "Европейские семена сорта Orchis, сушка на солнце, обжарка при 140 °C - каждый этап на виду.",
        link: { label: "О процессе", path: "/process" },
      },
      {
        title: "Лабораторный анализ",
        text: "COA: редуцирующие сахара, цвет, экстрактивные вещества, влажность, ситовый анализ.",
      },
      {
        title: "Зарегистрированный экспортёр",
        text: "IEC, APEDA RCMC, лицензия FSSAI и GST - документы доступны на сайте.",
        link: { label: "Сертификаты", path: "/certifications" },
      },
      {
        title: "Офисы в Индии и России",
        text: "Офисы в Раджкоте и Москве - на связи на всех этапах поставки.",
        link: { label: "Контакты", path: "/contact" },
      },
    ],
    formTitle: "Запрос на выпуск под вашей маркой",
    formText: "Заполните форму - мы свяжемся с вами, чтобы обсудить продукт, упаковку и объём.",
    form: {
      company: "Компания",
      companyPlaceholder: "Название компании",
      brand: "Торговая марка",
      brandPlaceholder: "Название вашей марки",
      product: "Продукт",
      anyProduct: "Несколько / пока не решили",
      packaging: "Упаковка",
      anyPackaging: "Пока не решили",
    },
  },
  en: {
    eyebrow: "Private Label",
    title: "Chicory under your brand",
    intro:
      "We supply our full range of Indian chicory for release under your own brand: from cubes and powder to liquid extract. Tell us about your product and packaging - we will prepare an offer.",
    cta: "Discuss your project",
    productsEyebrow: "Range",
    productsTitle: "What you can sell under your brand",
    productsText: "Every product in our catalogue is available for private label.",
    stepsEyebrow: "How it works",
    stepsTitle: "From enquiry to dispatch",
    steps: [
      { title: "Enquiry", text: "Tell us the product, volume and destination country via the form or by phone." },
      { title: "Product and packaging", text: "We agree the product specification, packaging format and labelling for your brand." },
      { title: "Production and control", text: "Production, lab analysis (COA) and packing." },
      { title: "Documents and dispatch", text: "We prepare the documents and ship to buyers, domestic and international." },
    ],
    packagingEyebrow: "Packaging",
    packagingTitle: "Packaging formats",
    packagingText: "We match the format to your sales channel - from retail shelf to manufacturing.",
    packaging: {
      pouch: { title: "Stand-up pouch", text: "Zip-lock pouch for ground and instant chicory." },
      jar: { title: "Jar", text: "Glass or tin jar for instant chicory." },
      carton: { title: "Carton box", text: "Box with an inner bag for retail sale." },
      bulk: { title: "HDPE bags", text: "300-micron HDPE bags: powder 25 kg, cubes 35 kg." },
    },
    whyEyebrow: "Why us",
    whyTitle: "Why VKUS India",
    why: [
      {
        title: "Control from seed to dispatch",
        text: "European Orchis seed, sun drying, roasting at 140 °C - every stage in view.",
        link: { label: "Our process", path: "/process" },
      },
      {
        title: "Lab analysis",
        text: "COA: reducing sugars, colour, extractable matter, moisture, sieve test.",
      },
      {
        title: "Registered exporter",
        text: "IEC, APEDA RCMC, FSSAI licence and GST - documents are on the site.",
        link: { label: "Certifications", path: "/certifications" },
      },
      {
        title: "Offices in India and Russia",
        text: "Offices in Rajkot and Moscow - in touch at every stage of supply.",
        link: { label: "Contacts", path: "/contact" },
      },
    ],
    formTitle: "Private label enquiry",
    formText: "Fill in the form - we will contact you to discuss the product, packaging and volume.",
    form: {
      company: "Company",
      companyPlaceholder: "Company name",
      brand: "Brand name",
      brandPlaceholder: "Your brand name",
      product: "Product",
      anyProduct: "Several / not decided yet",
      packaging: "Packaging",
      anyPackaging: "Not decided yet",
    },
  },
};

export type PrivateLabelFormLabels = PrivateLabelCopy["form"];
