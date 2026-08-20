import * as React from "react";
import { GitPullRequest, CornerDownRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function DispositionMockup() {
  const workflowTracks = [
    {
      actor: "Ketua Umum",
      action: "Instruksi Disposisi",
      note: "Segera koordinasikan dengan tim Bappilu & siapkan data legalitas untuk verifikasi factual KPU.",
      time: "20 Agu 2026, 10:15 WIB",
      badge: "Selesai",
    },
    {
      actor: "Sekretaris Jenderal",
      action: "Penerusan Petunjuk Teknis",
      note: "Teruskan ke Badan Advokasi Hukum dan Sekretariat DPW terkait untuk konfirmasi daftar hadir.",
      time: "20 Agu 2026, 11:30 WIB",
      badge: "Selesai",
    },
    {
      actor: "Bidang Hukum & Bappilu",
      action: "Tindak Lanjut & Persiapan Dokumen",
      note: "Sedang menyiapkan berkas verifikasi dan draf surat tanggapan.",
      time: "20 Agu 2026, 13:00 WIB",
      badge: "Dalam Proses",
    },
  ];

  return (
    <div className="w-full rounded-xl border border-border bg-card text-card-foreground shadow-lg overflow-hidden font-sans text-xs">
      <div className="flex items-center justify-between border-b border-border bg-muted/60 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <GitPullRequest className="h-4 w-4 text-primary" />
          <span className="font-semibold text-foreground">Lembar Disposisi Berjenjang</span>
        </div>
        <Badge variant="outline" className="text-[10px] border-primary/50 text-primary">
          Surat Ref: 112/EXT-KPU/IX/2026
        </Badge>
      </div>

      <div className="p-4 space-y-4">
        <div className="rounded-lg border border-border/80 bg-muted/20 p-3">
          <div className="text-[11px] text-muted-foreground uppercase font-semibold tracking-wider">
            Perihal Pokok Surat
          </div>
          <div className="text-sm font-semibold text-foreground mt-0.5">
            Penyampaian Jadwal Verifikasi Faktual Dokumen Partai Politik
          </div>
        </div>

        <div className="space-y-3 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-border">
          {workflowTracks.map((step, i) => (
            <div key={i} className="relative flex items-start gap-3 pl-2">
              <div className="z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <CornerDownRight className="h-3 w-3" />
              </div>
              <div className="flex-1 rounded-lg border border-border bg-background p-3">
                <div className="flex items-center justify-between">
                  <div className="font-semibold text-foreground">{step.actor}</div>
                  <span className="text-[10px] text-muted-foreground">{step.time}</span>
                </div>
                <div className="text-[11px] font-medium text-primary mt-0.5">{step.action}</div>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed bg-muted/30 p-2 rounded border border-border/40">
                  &ldquo;{step.note}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
