import * as React from "react";
import {
  Inbox,
  Send,
  GitPullRequest,
  Archive,
  Calendar,
  Network,
  ShieldCheck,
  BarChart3,
  LucideIcon,
} from "lucide-react";
import { Section } from "@/components/shared/section";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SITE_CONFIG } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  "surat-masuk": Inbox,
  "surat-keluar": Send,
  disposisi: GitPullRequest,
  arsip: Archive,
  agenda: Calendar,
  struktur: Network,
  persetujuan: ShieldCheck,
  laporan: BarChart3,
};

export function Features() {
  return (
    <Section
      id="fitur"
      eyebrow="Fitur Unggulan"
      title="Solusi Lengkap Tata Kelola Persuratan Organisasi"
      description="Semua fungsi administrasi penting dirancang khusus untuk memenuhi standar tata naskah dinas dan kebutuhan hierarki partai politik."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SITE_CONFIG.features.map((feature) => {
          const Icon = iconMap[feature.id] || Inbox;
          return (
            <Card
              key={feature.id}
              className="group border border-border/80 bg-card hover:border-primary/60 hover:shadow-md transition-all duration-200"
            >
              <CardHeader className="p-5 pb-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="rounded-lg bg-primary/10 p-2.5 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <Badge variant="outline" className="text-[10px] uppercase font-mono">
                    {feature.badge}
                  </Badge>
                </div>
                <CardTitle className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5 pt-0">
                <CardDescription className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
