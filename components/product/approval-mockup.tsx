import * as React from "react";
import { CheckCircle2, ShieldCheck, FileText, Stamp } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function ApprovalMockup() {
  const approvers = [
    {
      role: "Konseptor Surat",
      name: "Staf Sekretariat Jenderal",
      status: "Telah Draf",
      date: "19 Agu, 14:00",
      signed: true,
    },
    {
      role: "Pemeriksa Naskah",
      name: "Kepala Biro Administrasi",
      status: "Tervalidasi",
      date: "19 Agu, 16:30",
      signed: true,
    },
    {
      role: "Persetujuan 1",
      name: "Sekretaris Jenderal DPP",
      status: "Disetujui",
      date: "20 Agu, 09:15",
      signed: true,
    },
    {
      role: "Persetujuan Akhir",
      name: "Ketua Umum DPP",
      status: "Menunggu Tandatangan",
      date: "Menunggu",
      signed: false,
    },
  ];

  return (
    <div className="w-full rounded-xl border border-border bg-card text-card-foreground shadow-lg overflow-hidden font-sans text-xs">
      <div className="flex items-center justify-between border-b border-border bg-muted/60 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-primary" />
          <span className="font-semibold text-foreground">Alur Otorisasi & Tanda Tangan Naskah</span>
        </div>
        <Badge variant="warning" className="text-[10px]">
          1 Persetujuan Lagi
        </Badge>
      </div>

      <div className="p-4 space-y-4">
        <div className="flex items-start justify-between rounded-lg border border-border/80 bg-background p-3.5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <div className="font-mono text-xs font-semibold text-foreground">089/DPP-SK/VIII/2026</div>
              <div className="text-xs text-muted-foreground mt-0.5">
                SK Pengesahan Struktur Pengurus DPC Kabupaten Bogor (2026-2031)
              </div>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-1 text-[11px] text-muted-foreground bg-muted px-2 py-1 rounded">
            <Stamp className="h-3.5 w-3.5 text-primary" />
            <span>Digital Stamp Ready</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {approvers.map((appr, i) => (
            <div
              key={i}
              className={`rounded-lg border p-3 ${
                appr.signed
                  ? "border-emerald-500/30 bg-emerald-500/5"
                  : "border-amber-500/30 bg-amber-500/5"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground uppercase font-medium">{appr.role}</span>
                {appr.signed ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <div className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                )}
              </div>
              <div className="mt-1 font-semibold text-foreground truncate">{appr.name}</div>
              <div className="mt-2 text-[11px] font-medium flex items-center justify-between text-muted-foreground">
                <span>{appr.status}</span>
                <span className="text-[10px]">{appr.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
