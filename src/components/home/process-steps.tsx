import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

interface ProcessStepsProps {
  eyebrow: string;
  title: string;
  steps: { title: string; text: string }[];
  id?: string;
}

export function ProcessSteps({ eyebrow, title, steps, id = "process-title" }: ProcessStepsProps) {
  return (
    <section aria-labelledby={id} className="section-y">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} id={id} />
        <ol
          className={cn(
            "mt-12 grid gap-4 md:gap-6",
            steps.length === 4 ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3",
          )}
        >
          {steps.map((step, index) => (
            <li key={step.title} className="relative rounded-3xl border border-line p-7 lg:p-9">
              <span className="grid size-11 place-items-center rounded-full bg-leaf font-serif text-lg text-ink">
                {index + 1}
              </span>
              <h3 className="mt-6 font-serif text-[1.375rem] leading-snug text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-muted-strong">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
