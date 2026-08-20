import * as React from "react";
import { Section } from "@/components/shared/section";
import { Accordion } from "@/components/ui/accordion";
import { SITE_CONFIG } from "@/lib/constants";

export function FAQ() {
  const items = SITE_CONFIG.faqs.map((faq, index) => ({
    id: `faq-${index}`,
    title: faq.question,
    content: <p className="leading-relaxed">{faq.answer}</p>,
  }));

  return (
    <Section
      id="faq"
      eyebrow="Tanya Jawab"
      title="Pertanyaan yang Sering Diajukan"
      description="Informasi penting mengenai implementasi, keamanan, dan dukungan teknis sistem administrasi PartaiOS."
      containerClassName="max-w-4xl"
    >
      <div className="rounded-xl border border-border bg-card p-6 sm:p-8 shadow-sm">
        <Accordion items={items} />
      </div>
    </Section>
  );
}
