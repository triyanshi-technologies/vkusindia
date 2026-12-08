import { privateLabel } from "@/content/private-label";
import { LOCALES } from "@/i18n/config";
import { getProduct } from "@/lib/content";
import { handleFormSubmission } from "@/lib/forms/handle-submission";
import { privateLabelSchema } from "@/lib/forms/schemas";

/** "RU name / EN name" for the bilingual inbox; empty when nothing was picked. */
const bilingual = (names: (string | undefined)[]) => [...new Set(names.filter(Boolean))].join(" / ");

export async function POST(request: Request) {
  return handleFormSubmission(request, {
    kind: "private-label",
    schema: privateLabelSchema,
    validate: async ({ locale, product }) =>
      product && !(await getProduct(locale, product)) ? { product: "invalid" } : null,
    mail: async (data) => {
      const product = data.product
        ? bilingual((await Promise.all(LOCALES.map((l) => getProduct(l, data.product!)))).map((p) => p?.name))
        : "";
      const pack = data.packaging;
      const packaging = pack ? bilingual(LOCALES.map((l) => privateLabel[l].packaging[pack].title)) : "";
      return {
        subject: `Private label enquiry / Запрос private label: ${data.company}`,
        replyTo: data.email,
        rows: [
          ["Company / Компания", data.company],
          ["Brand / Торговая марка", data.brand],
          ["Product / Продукт", product],
          ["Packaging / Упаковка", packaging],
          ["Quantity, kg / Количество, кг", data.quantity],
          ["Name / Имя", data.name],
          ["Phone / Телефон", data.phone],
          ["Email", data.email],
          ["Country / Страна", data.country],
          ["Comment / Комментарий", data.comment],
          ["Page language / Язык страницы", data.locale.toUpperCase()],
        ],
      };
    },
  });
}
