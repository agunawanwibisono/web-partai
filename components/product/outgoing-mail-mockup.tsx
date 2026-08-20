import * as React from "react";
import { Send, FileCheck, Plus } from "lucide-react";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";

export function OutgoingMailMockup() {
  const outgoingItems = [
    {
      code: "128/DPP-INST/VIII/2026",
      classification: "Instruksi DPP",
      recipient: "Seluruh Ketua DPW Se-Indonesia",
      subject: "Instruksi Pelaksanaan Apel Siaga dan Konsolidasi Akbar Kader",
      date: "20 Agu 2026",
      status: "approved" as const,
      signer: "Ketua Umum & Sekjen",
    },
    {
      code: "095/DPP-SK/VIII/2026",
      classification: "Surat Keputusan (SK)",
      recipient: "DPD Kabupaten Malang",
      subject: "Pengesahan Susunan Personalia DPC Kabupaten Malang Periode 2026-2031",
      date: "19 Agu 2026",
      status: "processing" as const,
      signer: "Ketua Bidang OKK",
    },
    {
      code: "042/DPP-UND/VIII/2026",
      classification: "Surat Undangan",
      recipient: "Pimpinan Partai Koalisi",
      subject: "Undangan Pertemuan Silaturahmi Kebangsaan & Diskusi Panel",
      date: "18 Agu 2026",
      status: "draft" as const,
      signer: "Sekretaris Jenderal",
    },
  ];

  return (
    <div className="w-full rounded-xl border border-border bg-card text-card-foreground shadow-lg overflow-hidden font-sans text-xs">
      <div className="flex items-center justify-between border-b border-border bg-muted/60 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Send className="h-4 w-4 text-primary" />
          <span className="font-semibold text-foreground">Pembuatan Naskah & Surat Keluar</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 rounded bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground hover:bg-primary/90 shadow-sm">
            <Plus className="h-3 w-3" /> Buat Naskah Baru
          </button>
        </div>
      </div>

      <div className="overflow-x-auto p-4">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border/80 text-muted-foreground text-[11px]">
              <th className="pb-2 font-medium">Nomor Surat & Klasifikasi</th>
              <th className="pb-2 font-medium">Tujuan Penerima</th>
              <th className="pb-2 font-medium hidden sm:table-cell">Perihal & Penandatangan</th>
              <th className="pb-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40">
            {outgoingItems.map((item, i) => (
              <tr key={i} className="hover:bg-muted/30 transition-colors">
                <td className="py-2.5 pr-2">
                  <span className="font-mono font-medium text-foreground block">{item.code}</span>
                  <Badge variant="secondary" className="text-[10px] mt-0.5">
                    {item.classification}
                  </Badge>
                </td>
                <td className="py-2.5 pr-2 font-medium text-foreground">{item.recipient}</td>
                <td className="py-2.5 pr-2 hidden sm:table-cell max-w-[220px]">
                  <p className="truncate text-foreground font-normal">{item.subject}</p>
                  <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                    <FileCheck className="h-3 w-3 text-emerald-500" /> {item.signer}
                  </span>
                </td>
                <td className="py-2.5">
                  <StatusBadge status={item.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
