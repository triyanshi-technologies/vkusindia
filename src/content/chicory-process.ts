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
  /** Slideshow controls; `{n}` / `{total}` are filled in. */
  usesPrev: string;
  usesNext: string;
  usesPause: string;
  usesPlay: string;
  usesSlide: string;
  usesProducts: string;
  uses: ProcessUse[];
}

/** One "where it's used" slide. Text and facts come from the product descriptions and specs in the CMS. */
interface ProcessUse {
  id: ProcessUseId;
  label: string;
  text: string;
  facts: { value: string; label: string }[];
}

/** Catalogue products (CMS slugs) suited to each use; unknown or unlisted slugs are skipped. */
export const useProducts: Record<ProcessUseId, string[]> = {
  coffee: ["roasted-chicory-cubes", "roasted-chicory-granules", "roasted-chicory-powder", "instant-chicory-powder"],
  caffeineFree: ["instant-chicory-powder", "liquid-chicory-extract"],
  bakery: ["roasted-chicory-powder", "roasted-chicory-cubes", "liquid-chicory-extract"],
  confectionery: ["roasted-chicory-cubes", "liquid-chicory-extract"],
  supplements: ["sun-dried-chicory-cubes", "roasted-chicory-cubes"],
};

// All photos are CC0 / public domain (no attribution required), 4:3 WebP.
// Sources: Wikimedia Commons, WordPress Photo Directory, rawpixel and StockSnap public-domain collections.
export const processPhotos: Record<ProcessChapterId, string> = {
  field: "/images/process/field.webp",
  drying: "/images/process/drying.webp",
  roasting: "/images/process/roasting.webp",
  dispatch: "/images/process/dispatch-loading.webp",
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
        imageAlt: "Поддон с коробками перед погрузкой в грузовик",
        notes: [
          "Лабораторный анализ (COA): редуцирующие сахара, цвет, экстрактивные вещества, влажность, ситовый анализ",
          "Упаковка в мешки HDPE 300 мкм: порошок 25 кг, кубики 35 кг",
          "Оформление документов и отгрузка покупателю в России и за рубежом",
        ],
        facts: [],
      },
    ],
    usesTitle: "Где применяют",
    usesPrev: "Предыдущий слайд",
    usesNext: "Следующий слайд",
    usesPause: "Остановить показ",
    usesPlay: "Запустить показ",
    usesSlide: "{n} из {total}",
    usesProducts: "Наша продукция для этого",
    uses: [
      {
        id: "coffee",
        label: "Кофейные напитки и кофезаменители",
        text: "Жареный цикорий - основа ароматных напитков и кофезаменителей. Корни обжаривают в газовой печи и измельчают в мельнице с контролем температуры - для лучшего аромата и вкуса.",
        facts: [
          { value: "140 ± 5 °C", label: "температура обжарки" },
          { value: "мин. 70 %", label: "экстрактивные вещества, жареные кубики" },
          { value: "1-5 мм", label: "размер обжаренных гранул" },
        ],
      },
      {
        id: "caffeineFree",
        label: "Горячие напитки без кофеина",
        text: "Растворимый цикорий имеет приятный аромат и вкус, напоминающие кофе, но без кофеина. Жидкий экстракт пьют как самостоятельный напиток, разбавляя водой или молоком.",
        facts: [
          { value: "0", label: "кофеина" },
          { value: "> 30 %", label: "инулина в растворимом порошке" },
          { value: "Вода или молоко", label: "для разведения жидкого экстракта" },
        ],
      },
      {
        id: "bakery",
        label: "Хлебопечение",
        text: "Цикорий добавляют в выпечку, каши и десерты для приятного аромата. Кубики средней обжарки - сырьё для напитков, десертов и пищевой промышленности.",
        facts: [
          { value: "30-60 mesh", label: "помол обжаренного порошка" },
          { value: "мин. 74 %", label: "экстрагируемость порошка" },
          { value: "6 месяцев", label: "срок годности порошка" },
        ],
      },
      {
        id: "confectionery",
        label: "Кондитерские изделия",
        text: "Жареные кубики цикория - основа наполнителей кондитерских изделий, кубики средней обжарки идут в десерты. Жидкий экстракт придаёт десертам аромат.",
        facts: [
          { value: "мин. 70 %", label: "экстрактивные вещества" },
          { value: "макс. 15 %", label: "редуцирующие сахара" },
          { value: "макс. 5 %", label: "влажность жареных кубиков" },
        ],
      },
      {
        id: "supplements",
        label: "Пищевые добавки и БАД",
        text: "Сушёные (не жареные) кубики цикория - природный компонент лекарственных препаратов, БАД, добавок к пище, детского и диетического питания.",
        facts: [
          { value: "макс. 10 %", label: "влажность сушёных кубиков" },
          { value: "мин. 74 %", label: "экстрагируемость" },
          { value: "Под заказ", label: "размер кубиков - по требованию покупателя" },
        ],
      },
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
        imageAlt: "Pallet of cartons ready to be loaded into a truck",
        notes: [
          "Lab analysis (COA): reducing sugars, colour, extractable matter, moisture, sieve test",
          "Packed in 300-micron HDPE bags: powder 25 kg, cubes 35 kg",
          "Documentation and dispatch to buyers, domestic and international",
        ],
        facts: [],
      },
    ],
    usesTitle: "Where it's used",
    usesPrev: "Previous slide",
    usesNext: "Next slide",
    usesPause: "Pause slideshow",
    usesPlay: "Play slideshow",
    usesSlide: "{n} of {total}",
    usesProducts: "Our products for this",
    uses: [
      {
        id: "coffee",
        label: "Coffee drinks and coffee substitutes",
        text: "Roasted chicory is the basis for aromatic drinks and coffee substitutes. The roots are roasted in a natural-gas roaster and ground in a heat-controlled grinder for better aroma and flavour.",
        facts: [
          { value: "140 ± 5 °C", label: "roasting temperature" },
          { value: "min 70%", label: "extractable matter, roasted cubes" },
          { value: "1-5 mm", label: "roasted granule size" },
        ],
      },
      {
        id: "caffeineFree",
        label: "Caffeine-free hot drinks",
        text: "Instant chicory has a pleasant aroma and a taste reminiscent of coffee, but is caffeine-free. Liquid extract is enjoyed on its own, diluted with water or milk.",
        facts: [
          { value: "0", label: "caffeine" },
          { value: "> 30%", label: "inulin in instant powder" },
          { value: "Water or milk", label: "to dilute the liquid extract" },
        ],
      },
      {
        id: "bakery",
        label: "Bakery",
        text: "Chicory is added to baked goods, cereals and desserts for a pleasant aroma. Medium-roast cubes are raw material for drinks, desserts and the food industry.",
        facts: [
          { value: "30-60 mesh", label: "roasted powder grind" },
          { value: "min 74%", label: "powder extractability" },
          { value: "6 months", label: "powder shelf life" },
        ],
      },
      {
        id: "confectionery",
        label: "Confectionery",
        text: "Roasted chicory cubes are the basis for confectionery fillings, and medium roast goes into desserts. Liquid extract adds aroma to desserts.",
        facts: [
          { value: "min 70%", label: "extractable matter" },
          { value: "max 15%", label: "reducing sugars" },
          { value: "max 5%", label: "moisture, roasted cubes" },
        ],
      },
      {
        id: "supplements",
        label: "Food additives and supplements",
        text: "Dried (not roasted) chicory cubes are a natural component of medicines, dietary supplements, food additives, baby food and dietary nutrition.",
        facts: [
          { value: "max 10%", label: "moisture, sun-dried cubes" },
          { value: "min 74%", label: "extractability" },
          { value: "To order", label: "cube size, to the buyer's requirements" },
        ],
      },
    ],
  },
};
