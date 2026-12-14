import type { Localized } from "./types";

export interface FaqItem {
  question: string;
  answer?: string;
  list?: string[];
}

interface FaqCopy {
  eyebrow: string;
  title: string;
  helpTitle: string;
  helpText: string;
  items: FaqItem[];
}

/** Chicory FAQs supplied by the owner, shown on the home page. */
export const faq: Localized<FaqCopy> = {
  ru: {
    eyebrow: "Вопросы и ответы",
    title: "Всё о цикории",
    helpTitle: "Остались вопросы?",
    helpText: "Отправьте запрос - мы свяжемся с вами.",
    items: [
      {
        question: "Цикорий - это разновидность кофе?",
        answer:
          "Нет. Цикорий - другое растение, а не разновидность кофе. Кофе известен содержанием кофеина, а корень цикория от природы богат инулином - растворимым пищевым волокном. Из обжаренных корней можно заваривать напиток без кофеина или смешивать их с кофе.",
      },
      {
        question: "Содержит ли цикорий кофеин от природы?",
        answer:
          "Нет. Корень цикория от природы не содержит кофеина. В напитке из кофе и цикория кофеин содержится за счёт кофе.",
      },
      {
        question: "Что содержит цикорий?",
        answer:
          "Инулин - природное растворимое пищевое волокно, которое содержится в корнях цикория. Он относится к группе фруктанов и ценится как пребиотическое волокно в отдельных пищевых рецептурах. Это один из ключевых природных компонентов цикория - так же, как кофеин ассоциируется с кофе.",
      },
      {
        question: "Какой вкус у цикория?",
        answer:
          "У цикория землистый, горький вкус. Обжарка придаёт более глубокий цвет и насыщенные ноты обжарки, которые могут дополнять кофе.",
      },
      {
        question: "В каких формах выпускается цикорий?",
        answer:
          "Распространённые коммерческие формы: сушёные на солнце кубики, обжаренные кубики, обжаренные гранулы, обжаренный порошок, растворимый порошок цикория и жидкий экстракт цикория.",
      },
      {
        question: "Какие способы сушки применяются для цикория?",
        list: ["Распылительная сушка", "Вакуумная сушка", "Сублимационная сушка"],
      },
      {
        question: "Можно ли употреблять цикорий отдельно?",
        answer:
          "Да. Обжаренный цикорий можно заваривать самостоятельно как напиток без кофеина. У него характерный землистый, слегка горьковатый вкус.",
      },
      {
        question: "Как хранить порошок цикория?",
        answer:
          "Порошок цикория следует хранить в герметичной таре в прохладном сухом месте, вдали от прямых солнечных лучей и влаги. Правильное хранение помогает сохранить его вкус, аромат и качество.",
      },
      {
        question: "Чем полезен цикорий?",
        answer:
          "Корень цикория - натуральный источник инулина, растворимого пищевого волокна, которое действует как пребиотик, поддерживая полезные бактерии кишечника. Он может способствовать здоровью пищеварения, а также используется в пищевых рецептурах для обогащения волокнами. Кроме того, обжаренный цикорий - альтернатива кофе без кофеина с характерным землистым вкусом.",
      },
    ],
  },
  en: {
    eyebrow: "FAQ",
    title: "Everything about chicory",
    helpTitle: "Still have a question?",
    helpText: "Send us an enquiry and we will get back to you.",
    items: [
      {
        question: "Is chicory a type of coffee?",
        answer:
          "No. Chicory is a different plant, not a type of coffee. While coffee is known for its caffeine content, chicory root is naturally rich in inulin, a soluble dietary fibre. Its roasted roots can be brewed as a caffeine-free drink or blended with coffee.",
      },
      {
        question: "Does chicory naturally contain caffeine?",
        answer:
          "No. Chicory root is naturally caffeine-free. A drink containing coffee and chicory gets its caffeine from the coffee.",
      },
      {
        question: "What does chicory contain?",
        answer:
          "Inulin is a naturally occurring soluble dietary fibre found in chicory roots. It belongs to the fructan family and is valued as a prebiotic fibre ingredient in selected food formulations. Think of it as one of chicory's key natural components, much like caffeine is associated with coffee.",
      },
      {
        question: "What does chicory taste like?",
        answer:
          "Chicory has an earthy, bitter flavour. Roasting develops deeper colour and richer roasted notes that can complement coffee.",
      },
      {
        question: "What forms of chicory are available?",
        answer:
          "Common commercial formats include sun-dried cubes, roasted cubes, roasted granules, roasted powder, instant chicory powder and liquid chicory extract.",
      },
      {
        question: "What are the different drying processes used for chicory?",
        list: ["Spray drying", "Vacuum drying", "Freeze drying"],
      },
      {
        question: "Can chicory be consumed on its own?",
        answer:
          "Yes. Roasted chicory can be brewed independently as a caffeine-free beverage. It has a distinct earthy and slightly bitter flavour.",
      },
      {
        question: "How should chicory powder be stored?",
        answer:
          "Chicory powder should be stored in an airtight container in a cool, dry place, away from direct sunlight and moisture. Proper storage helps maintain its flavour, aroma and quality.",
      },
      {
        question: "What are the benefits of chicory?",
        answer:
          "Chicory root is a natural source of inulin, a soluble dietary fibre that acts as a prebiotic by supporting beneficial gut bacteria. It can contribute to digestive health and is also used in food formulations to add fibre. Additionally, roasted chicory offers a caffeine-free alternative to coffee with its distinctive earthy flavour.",
      },
    ],
  },
};
