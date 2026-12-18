import type { Localized } from "./types";

/** Page copy for the home and about pages. */

export const welcome: Localized = {
  ru: "Добро пожаловать во «Вкусы Индии» - надёжное имя в мировой пищевой индустрии в качестве производителя, импортёра и экспортёра. С твёрдой приверженностью качеству, надёжности и удовлетворённости клиентов мы специализируемся на производстве, поиске и поставке широкого ассортимента высококачественных продуктов питания на мировых рынках.",
  en: "Welcome to VKUS India - a trusted name in the global food industry as a manufacturer, importer and exporter. With a firm commitment to quality, reliability and customer satisfaction, we specialise in manufacturing, sourcing and supplying a wide range of high-quality food products across global markets.",
};

export const heroLead: Localized = {
  ru: "Компания «Вкусы Индии» ищет и поставляет высококачественные продукты питания из Индии - с упором на качество, надёжность и долгосрочное партнёрство.",
  en: "VKUS India sources and supplies high-quality food products from India - with a focus on quality, reliability and long-term partnership.",
};

export const heroImage = {
  src: "/images/hero/chicory-banner.webp",
  alt: {
    ru: "Цветы цикория и молотый цикорий в керамической чаше",
    en: "Chicory flowers and ground chicory in a ceramic bowl",
  } satisfies Localized,
};

export const showcaseImage = {
  src: "/images/home/chicory-showcase.webp",
  alt: {
    ru: "Цветы цикория, растворимый цикорий в чаше, жареные кубики и чашка напитка",
    en: "Chicory flowers, instant chicory in a bowl, roasted cubes and a cup of the drink",
  } satisfies Localized,
};

export const about = {
  intro: {
    ru: "Наша компания заслужила надёжную репутацию, связывая производителей и покупателей по всем континентам. Мы тесно сотрудничаем с фермерами, производителями, дистрибьюторами и розничными торговцами, чтобы обеспечить своевременную доставку безопасных высококачественных продуктов питания, соответствующих мировым стандартам.",
    en: "Our company has earned a solid reputation for connecting producers and buyers across continents. We work closely with farmers, manufacturers, distributors and retailers to ensure the timely delivery of safe, high-quality food products that meet global standards.",
  } satisfies Localized,
  partnership: {
    ru: "В компании «Вкусы Индии» мы верим в развитие долгосрочных партнёрских отношений, основанных на доверии, прозрачности и взаимном росте. Независимо от того, хотите ли вы импортировать высококачественную продукцию или расширить свой экспортный охват, наша команда обеспечивает бесперебойную логистику, надлежащую документацию и бесперебойную трансграничную торговлю.",
    en: "At VKUS India we believe in building long-term partnerships founded on trust, transparency and mutual growth. Whether you want to import high-quality products or expand your export reach, our dedicated team ensures smooth logistics, proper documentation and seamless cross-border trade.",
  } satisfies Localized,
  closing: {
    ru: "Позвольте нам стать вашим проводником к качественному мировому снабжению продуктами питания и их дистрибуции.",
    en: "Let us be your gateway to quality global food sourcing and distribution.",
  } satisfies Localized,
};

/** Principles distilled from the company's own About text; `points` add detail on the about page only. */
export const principles: Localized<{ title: string; text: string; points: string[] }[]> = {
  ru: [
    {
      title: "Работаем с источником",
      text: "Тесно сотрудничаем с фермерами, производителями, дистрибьюторами и розничными торговцами.",
      points: [
        "Поиск и поставка высококачественного цикория на международных рынках",
      ],
    },
    {
      title: "Качество по мировым стандартам",
      text: "Поставляем безопасные, высококачественные продукты питания, соответствующие мировым стандартам.",
      points: [
        "Твёрдая приверженность качеству, надёжности и удовлетворённости клиентов",
      ],
    },
    {
      title: "Логистика и документы",
      text: "Берём на себя бесперебойную логистику, надлежащую документацию и трансграничную торговлю.",
      points: [
        "Импорт высококачественной продукции или расширение экспортного охвата",
      ],
    },
    {
      title: "Долгосрочное партнёрство",
      text: "Строим отношения на доверии, прозрачности и взаимном росте.",
      points: [
        "Надёжное имя в мировой индустрии импорта и экспорта",
      ],
    },
  ],
  en: [
    {
      title: "Close to the source",
      text: "We work closely with farmers, manufacturers, distributors and retailers.",
      points: [
        "Sourcing and supplying high-quality chicory across international markets",
      ],
    },
    {
      title: "Quality to global standards",
      text: "We deliver safe, high-quality food products that meet global standards.",
      points: [
        "A firm commitment to quality, reliability and customer satisfaction",
      ],
    },
    {
      title: "Logistics and paperwork",
      text: "We take care of smooth logistics, proper documentation and cross-border trade.",
      points: [
        "Import high-quality products or expand your export reach",
      ],
    },
    {
      title: "Long-term partnership",
      text: "We build relationships on trust, transparency and mutual growth.",
      points: [
        "A trusted name in global import and export",
      ],
    },
  ],
};
