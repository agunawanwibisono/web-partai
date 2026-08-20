import * as React from "react";
import Image from "next/image";
import { Section } from "@/components/shared/section";
import { SITE_CONFIG } from "@/lib/constants";

export function Workflow() {
  return (
    <Section
      id="alur-kerja"
      eyebrow="Alur Terstandar"
      title="Alur Naskah Dinas dari Penerimaan hingga Pengarsipan"
      description="Proses transparan, dapat dilacak setiap saat, serta mencegah penumpukan surat tanpa tindak lanjut."
    >
      <div className="space-y-12">
        {/* Step-by-step 6 stage cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {SITE_CONFIG.workflowSteps.map((step) => (
            <div
              key={step.step}
              className="relative flex flex-col justify-between rounded-xl border border-border/80 bg-background p-4 hover:border-primary/50 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary font-bold text-xs text-primary-foreground">
                    0{step.step}
                  </div>
                  <span className="text-[11px] font-medium text-muted-foreground uppercase">
                    Tahap {step.step}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-foreground mb-1.5">{step.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Higgsfield Workflow Supporting Visual Graphic */}
        <div className="relative w-full overflow-hidden rounded-xl border border-border bg-muted/20 aspect-[21/9]">
          <Image
            src="/images/workflow/workflow-diagram.png"
            alt="Diagram alur kerja disposisi dan persuratan partai"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent flex items-end p-6">
            <div className="max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Otomasi Persetujuan & Disposisi
              </span>
              <p className="text-xs sm:text-sm text-foreground mt-1 font-medium">
                Pimpinan dapat meninjau naskah dan menandatangani surat kapan saja, di mana saja, tanpa hambatan birokrasi manual.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
