import type { Localized, ProcessRoute } from "./types";

export type ProcessChapterId = "field" | "drying" | "roasting" | "dispatch";

/** Uses shown under the home overview (wording from the product descriptions); the id picks the photo. */
export type ProcessUseId = "coffee" | "caffeineFree" | "bakery" | "confectionery" | "supplements";

interface ProcessFact {
  value: string;
  label: string;
}

interface ProcessBranch {
  title: string;
  text: string;
  route: ProcessRoute;
}

export interface ProcessChapter {
  id: ProcessChapterId;
  title: string;
  /** One line for the home page overview. */
  summary: string;
  imageAlt: string;
  period?: string;
  notes: string[];
  facts: ProcessFact[];
  /** Products of this route leave the process at this chapter. */
  output?: ProcessRoute;
  /** Roasting splits into two product routes. */
  branches?: ProcessBranch[];
}

interface ChicoryProcessCopy {
  eyebrow: string;
  title: string;
  intro: string;
  /** Home overview button to the process page. */
  more: string;
  outputLabel: string;
  chapters: ProcessChapter[];
  usesTitle: string;
  /** Carousel arrow labels. */
  usesPrev: string;
  usesNext: string;
  uses: { id: ProcessUseId; label: string; text: string }[];
}

// All photos are CC0 / public domain (no attribution required), 4:3 WebP.
// Sources: Wikimedia Commons, WordPress Photo Directory, rawpixel and StockSnap public-domain collections.
export const processPhotos: Record<ProcessChapterId, string> = {
  field: "/images/process/field.webp",
  drying: "/images/process/drying.webp",
  roasting: "/images/process/roasting.webp",
  dispatch: "/images/process/dispatch.webp",
};

export const usePhotos: Record<ProcessUseId, string> = {
  coffee: "/images/uses/coffee.webp",
  caffeineFree: "/images/uses/caffeine-free.webp",
  bakery: "/images/uses/bakery.webp",
  confectionery: "/images/uses/confectionery.webp",
  supplements: "/images/uses/supplements.webp",
};

/** "Seed to cup": brief overview on home, full chapters on the process page. Condensed from the manufacturer's process sheet. */
export const chicoryProcess: Localized<ChicoryProcessCopy> = {
  ru: {
    eyebrow: "От семени до чашки",
    title: "Путь цикория",
    intro:
      "Цикорий - холодостойкое растение семейства астровых с характерной горчинкой и высоким содержанием инулина, полезной пребиотической клетчатки. Листовые сорта выращивают ради зелени, корневые - для обжарки и переработки.",
    more: "Весь процесс",
    outputLabel: "Продукция этого этапа",
    chapters: [
      {
        id: "field",
        title: "Поле",
        summary: "Семена из Европы (сорт Orchis), посев в супесчаную почву, сбор урожая в марте - мае",
        imageAlt: "Цветок цикория",
        period: "сентябрь - май",
        notes: [
          "Семена из Европы, сорт Orchis",
          "Посев в лёгкую супесчаную почву",
          "Посев: разбросом 1,7 кг/га или рядами 1 кг/га",
          "Сбор урожая: март - май, выкапывание и удаление кроны",
        ],
        facts: [
          { value: "15 дней", label: "интервал полива" },
          { value: "1 раз", label: "прополка и прореживание" },
        ],
      },
      {
        id: "drying",
        title: "Приёмка и сушка",
        summary: "Мойка, нарезка и сушка на солнце при 35-45 °C до влажности 9-10 %",
        imageAlt: "Сушка на солнце под открытым небом",
        notes: [
          "Механическая мойка и нарезка, 5 т/ч",
          "Сушка на чёрных листах HDPE, переворачивание дважды в день",
          "Хранение в джутовых мешках, сортировка по ситам 2, 7, 15 мм и крупнее",
        ],
        facts: [
          { value: "13×13×10 мм", label: "кубики" },
          { value: "35-45 °C", label: "сушка на солнце" },
          { value: "2-3 дня", label: "сушка" },
          { value: "9-10 %", label: "влажность" },
        ],
        output: "dried",
      },
      {
        id: "roasting",
        title: "Обжарка",
        summary: "Обжарка при 140 ± 5 °C, затем упаковка обжаренного цикория или экстракция",
        imageAlt: "Барабан обжарочной машины",
        notes: [],
        facts: [
          { value: "140 ± 5 °C", label: "температура" },
          { value: "80-95 мин", label: "время обжарки" },
          { value: "400 кг/ч", label: "производительность" },
        ],
        branches: [
          { title: "Обжаренный цикорий", text: "Охлаждение и упаковка", route: "roasted" },
          {
            title: "Жидкий цикорий",
            text: "Экстракт сушат распылением, в вакууме или сублимацией",
            route: "extract",
          },
        ],
      },
      {
        id: "dispatch",
        title: "Контроль и отгрузка",
        summary: "Лабораторный анализ (COA), упаковка в мешки HDPE и отгрузка в России и за рубежом",
        imageAlt: "Мешки на поддоне на складе",
        notes: [
          "Лабораторный анализ (COA): редуцирующие сахара, цвет, экстрактивные вещества, влажность, ситовый анализ",
          "Упаковка в мешки HDPE 300 мкм: порошок 25 кг, кубики 35 кг",
          "Оформление документов и отгрузка покупателю в России и за рубежом",
        ],
        facts: [],
      },
    ],
    usesTitle: "Где применяют",
    usesPrev: "Предыдущие",
    usesNext: "Следующие",
    uses: [
      { id: "coffee", label: "Кофейные напитки и кофезаменители", text: "Основа ароматных напитков и кофезаменителей" },
      { id: "caffeineFree", label: "Горячие напитки без кофеина", text: "Аромат и вкус, напоминающие кофе, но без кофеина" },
      { id: "bakery", label: "Хлебопечение", text: "Добавляют в выпечку, каши и десерты" },
      { id: "confectionery", label: "Кондитерские изделия", text: "Наполнители кондитерских изделий и десерты" },
      { id: "supplements", label: "Пищевые добавки и БАД", text: "Добавки к пище, БАД и детское питание" },
    ],
  },
  en: {
    eyebrow: "From seed to cup",
    title: "The journey of chicory",
    intro:
      "Chicory is a cool-weather plant of the daisy family (Asteraceae), known for its distinct bitter taste and high inulin content, a healthy prebiotic fibre. Leafy varieties are grown for their greens, root varieties for roasting and processing.",
    more: "See the full process",
    outputLabel: "Products from this stage",
    chapters: [
      {
        id: "field",
        title: "Field",
        summary: "Seeds from Europe (Orchis), sown in sandy loam, harvested March - May",
        imageAlt: "Chicory flower",
        period: "Sept - May",
        notes: [
          "Seeds from Europe, variety Orchis",
          "Sown in light sandy loam",
          "Broadcast 1.7 kg/ha or line sowing 1 kg/ha",
          "Harvest Mar - May, uprooting and crown removal",
        ],
        facts: [
          { value: "15 days", label: "irrigation interval" },
          { value: "Once", label: "weeding and thinning" },
        ],
      },
      {
        id: "drying",
        title: "Reception and drying",
        summary: "Washed, diced and sun dried at 35-45 °C to 9-10% moisture",
        imageAlt: "Sun drying in the open air",
        notes: [
          "Mechanical washing and dicing, 5 t/h",
          "Dried on black HDPE sheets, turned twice a day",
          "Stored in jute bags, graded by sieve: 2, 7, 15 mm and above",
        ],
        facts: [
          { value: "13×13×10 mm", label: "cubes" },
          { value: "35-45 °C", label: "sun drying" },
          { value: "2-3 days", label: "drying" },
          { value: "9-10%", label: "moisture" },
        ],
        output: "dried",
      },
      {
        id: "roasting",
        title: "Roasting",
        summary: "Roasted at 140 ± 5 °C, then packed as roasted chicory or extracted",
        imageAlt: "Roasting machine drum",
        notes: [],
        facts: [
          { value: "140 ± 5 °C", label: "temperature" },
          { value: "80-95 min", label: "roasting time" },
          { value: "400 kg/h", label: "capacity" },
        ],
        branches: [
          { title: "Roasted chicory", text: "Cooling and packing", route: "roasted" },
          {
            title: "Liquid chicory",
            text: "The extract is spray, vacuum or freeze dried",
            route: "extract",
          },
        ],
      },
      {
        id: "dispatch",
        title: "Quality and dispatch",
        summary: "Lab tested (COA), packed in HDPE bags and shipped worldwide",
        imageAlt: "Sacks stacked on a pallet in a warehouse",
        notes: [
          "Lab analysis (COA): reducing sugars, colour, extractable matter, moisture, sieve test",
          "Packed in 300-micron HDPE bags: powder 25 kg, cubes 35 kg",
          "Documentation and dispatch to buyers, domestic and international",
        ],
        facts: [],
      },
    ],
    usesTitle: "Where it's used",
    usesPrev: "Previous",
    usesNext: "Next",
    uses: [
      { id: "coffee", label: "Coffee drinks and coffee substitutes", text: "Basis for aromatic drinks and coffee substitutes" },
      { id: "caffeineFree", label: "Caffeine-free hot drinks", text: "Coffee-like aroma and taste, without caffeine" },
      { id: "bakery", label: "Bakery", text: "Added to baked goods, cereals and desserts" },
      { id: "confectionery", label: "Confectionery", text: "Used in confectionery fillings and desserts" },
      { id: "supplements", label: "Food additives and supplements", text: "Food additives, dietary supplements and baby food" },
    ],
  },
};
