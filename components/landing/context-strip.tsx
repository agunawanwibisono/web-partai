import * as React from "react";
import { Building2, Landmark, Users, FileText } from "lucide-react";
import { Container } from "@/components/shared/container";

export function ContextStrip() {
  const contexts = [
    {
      icon: Landmark,
      label: "Dewan Pimpinan Pusat",
      desc: "Instruksi nasional & SK",
    },
    {
      icon: Building2,
      label: "Pengurus Wilayah (38 Prov)",
      desc: "Koordinasi daerah & muswil",
    },
    {
      icon: Users,
      label: "Pengurus Cabang (514 Kab/Kota)",
      desc: "Administrasi konsolidasi",
    },
    {
      icon: FileText,
      label: "Sekretariat Jenderal",
      desc: "Buku agenda & distribusi",
    },
  ];

  return (
    <div className="border-b border-border/40 bg-muted/40 py-8">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {contexts.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-lg border border-border/50 bg-background/60 p-3 sm:p-4"
              >
                <div className="rounded-md bg-primary/10 p-2 text-primary shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-foreground">{item.label}</div>
                  <div className="text-[11px] sm:text-xs text-muted-foreground mt-0.5">{item.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
