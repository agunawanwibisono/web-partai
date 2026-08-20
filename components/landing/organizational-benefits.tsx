import * as React from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { Section } from "@/components/shared/section";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { SITE_CONFIG } from "@/lib/constants";

export function OrganizationalBenefits() {
  return (
    <Section
      id="tingkatan"
      eyebrow="Tingkat Organisasi"
      title="Manfaat Nyata di Setiap Lini Kepengurusan"
      description="Menjawab tantangan spesifik yang dihadapi pengurus mulai dari koordinasi skala nasional hingga eksekusi di tingkat daerah."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SITE_CONFIG.organizationalBenefits.map((item, idx) => (
          <Card
            key={idx}
            className="border border-border/80 bg-card hover:border-primary/50 transition-all flex flex-col justify-between"
          >
            <CardHeader className="p-6 pb-3">
              <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase font-bold mb-1">
                <ShieldCheck className="h-4 w-4" />
                <span>Jenjang 0{idx + 1}</span>
              </div>
              <CardTitle className="text-xl font-bold text-foreground">
                {item.level}
              </CardTitle>
              <p className="text-xs sm:text-sm text-muted-foreground mt-2 leading-relaxed">
                {item.description}
              </p>
            </CardHeader>

            <CardContent className="p-6 pt-2">
              <div className="space-y-2 border-t border-border/50 pt-4">
                {item.highlights.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
