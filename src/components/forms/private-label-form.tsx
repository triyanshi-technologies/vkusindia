"use client";

import { PACKAGING_IDS, type PackagingId, type PrivateLabelFormLabels } from "@/content/private-label";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { FIELD_LIMITS, PHONE_PATTERN } from "@/lib/forms/shared";
import { buttonClass } from "@/components/ui/button";
import { IconArrowRight } from "@/components/ui/icons";

import {
  ConsentField,
  FormStatusMessage,
  SelectField,
  TextAreaField,
  TextField,
} from "./fields";
import { useFormSubmission } from "./use-form-submission";

interface PrivateLabelFormProps {
  locale: Locale;
  products: { slug: string; name: string }[];
  packaging: Record<PackagingId, { title: string }>;
  labels: Dictionary["form"];
  extra: PrivateLabelFormLabels;
  privacyHref: string;
}

export function PrivateLabelForm({ locale, products, packaging, labels, extra, privacyHref }: PrivateLabelFormProps) {
  const { status, errors, message, formProps, hydrated } = useFormSubmission();
  const error = (name: string) => {
    const code = errors[name];
    return code ? labels.errors[code] : undefined;
  };
  const L = FIELD_LIMITS;

  return (
    <form {...formProps} className="relative grid gap-5 sm:grid-cols-2">
      <input type="hidden" name="locale" value={locale} />

      <TextField
        name="name"
        label={labels.name}
        placeholder={labels.placeholders.name}
        autoComplete="name"
        required
        minLength={L.name.min}
        maxLength={L.name.max}
        error={error("name")}
      />
      <TextField
        name="company"
        label={extra.company}
        placeholder={extra.companyPlaceholder}
        autoComplete="organization"
        required
        minLength={L.company.min}
        maxLength={L.company.max}
        error={error("company")}
      />
      <TextField
        name="phone"
        type="tel"
        label={labels.phone}
        placeholder={labels.placeholders.phone}
        autoComplete="tel"
        inputMode="tel"
        required
        minLength={L.phone.min}
        maxLength={L.phone.max}
        pattern={PHONE_PATTERN}
        error={error("phone")}
      />
      <TextField
        name="email"
        type="email"
        label={labels.email}
        placeholder={labels.placeholders.email}
        autoComplete="email"
        required
        maxLength={L.email.max}
        error={error("email")}
      />
      <TextField
        name="country"
        label={labels.country}
        placeholder={labels.placeholders.country}
        autoComplete="country-name"
        required
        minLength={L.country.min}
        maxLength={L.country.max}
        error={error("country")}
      />
      <TextField
        name="brand"
        label={extra.brand}
        optionalLabel={labels.optional}
        placeholder={extra.brandPlaceholder}
        maxLength={L.brand.max}
        error={error("brand")}
      />
      <SelectField name="product" label={extra.product} defaultValue="">
        <option value="">{extra.anyProduct}</option>
        {products.map((p) => (
          <option key={p.slug} value={p.slug}>
            {p.name}
          </option>
        ))}
      </SelectField>
      <SelectField name="packaging" label={extra.packaging} defaultValue="">
        <option value="">{extra.anyPackaging}</option>
        {PACKAGING_IDS.map((id) => (
          <option key={id} value={id}>
            {packaging[id].title}
          </option>
        ))}
      </SelectField>
      <TextField
        name="quantity"
        type="number"
        label={labels.quantity}
        placeholder={labels.placeholders.quantity}
        inputMode="numeric"
        required
        min={L.quantity.min}
        max={L.quantity.max}
        step={1}
        error={error("quantity")}
        className="sm:col-span-2"
      />
      <TextAreaField
        name="comment"
        label={labels.comment}
        optionalLabel={labels.optional}
        placeholder={labels.placeholders.comment}
        maxLength={L.comment.max}
        rows={3}
        error={error("comment")}
        className="sm:col-span-2"
      />

      <div className="sm:col-span-2">
        <ConsentField
          text={labels.consent}
          linkLabel={labels.consentLink}
          href={privacyHref}
          error={error("consent")}
        />
      </div>

      <p role="note" className="text-sm text-muted-strong sm:col-span-2">
        {labels.demoNotice}
      </p>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" disabled={!hydrated || status === "submitting"} className={buttonClass({ size: "lg" })}>
          {status === "submitting" ? labels.submitting : labels.submit}
          <IconArrowRight className="size-4" />
        </button>
        <FormStatusMessage message={message} labels={labels.status} />
      </div>
    </form>
  );
}
