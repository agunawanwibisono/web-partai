import * as React from "react";
import {
  Inbox,
  Filter,
  Download,
  Eye,
  FileSpreadsheet,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function IncomingMailMockup() {
  const mailItems = [
    {
      agendaNo: "SM-2026/08/0142",
      refNo: "112/EXT-KPU/IX/2026",
      sender: "Komisi Pemilihan Umum RI",
      subject: "Penyampaian Jadwal Verifikasi Faktual Dokumen Partai",
      date: "20 Agu 2026",
      urgency: "Sangat Segera",
      status: "processing" as const,
      dispositionTo: "Ketua Umum, Bappilu",
    },
    {
      agendaNo: "SM-2026/08/0141",
      refNo: "048/DPW-JB/VIII/2026",
      sender: "DPW Jawa Barat",
      subject: "Laporan Evaluasi Rapat Kerja Daerah dan Usulan SK DPC",
      date: "19 Agu 2026",
      urgency: "Penting",
      status: "pending" as const,
      dispositionTo: "Sekretaris Jenderal",
    },
    {
      agendaNo: "SM-2026/08/0140",
      refNo: "022/BAWASLU/VIII/2026",
      sender: "Badan Pengawas Pemilu RI",
      subject: "Undangan Rapat Koordinasi Penanganan Pelanggaran Administrasi",
      date: "18 Agu 2026",
      urgency: "Biasa",
      status: "approved" as const,
      dispositionTo: "Bidang Hukum & Advokasi",
    },
    {
      agendaNo: "SM-2026/08/0139",
      refNo: "015/DPC-SBY/VIII/2026",
      sender: "DPC Kota Surabaya",
      subject: "Laporan Pelaksanaan Pendidikan Politik Kader Muda",
      date: "17 Agu 2026",
      urgency: "Biasa",
      status: "archived" as const,
      dispositionTo: "Bidang Kaderisasi",
    },
  ];

  return (
    <div className="w-full rounded-xl border border-border bg-card text-card-foreground shadow-lg overflow-hidden font-sans text-xs">
      <div className="flex items-center justify-between border-b border-border bg-muted/60 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Inbox className="h-4 w-4 text-primary" />
          <span className="font-semibold text-foreground">Buku Agenda Surat Masuk Digital</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 rounded border border-border bg-background px-2 py-1 text-[11px] text-muted-foreground hover:text-foreground">
            <Filter className="h-3 w-3" /> Filter
          </button>
          <button className="flex items-center gap-1 rounded border border-border bg-background px-2 py-1 text-[11px] text-muted-foreground hover:text-foreground">
            <Download className="h-3 w-3" /> Ekspor
          </button>
        </div>
      </div>

      <div className="overflow-x-auto p-4">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border/80 text-muted-foreground text-[11px]">
              <th className="pb-2 font-medium">No. Agenda & Surat</th>
              <th className="pb-2 font-medium">Pengirim</th>
              <th className="pb-2 font-medium hidden sm:table-cell">Perihal & Disposisi</th>
              <th className="pb-2 font-medium">Sifat</th>
              <th className="pb-2 font-medium text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40">
            {mailItems.map((item, i) => (
              <tr key={i} className="hover:bg-muted/30 transition-colors">
                <td className="py-2.5 pr-2">
                  <span className="font-mono font-medium text-primary block">{item.agendaNo}</span>
                  <span className="text-[11px] text-muted-foreground">{item.refNo}</span>
                </td>
                <td className="py-2.5 pr-2 font-medium text-foreground">{item.sender}</td>
                <td className="py-2.5 pr-2 hidden sm:table-cell max-w-[200px]">
                  <p className="truncate text-foreground font-normal">{item.subject}</p>
                  <span className="text-[10px] text-muted-foreground">Tujuan: {item.dispositionTo}</span>
                </td>
                <td className="py-2.5 pr-2">
                  <Badge
                    variant="outline"
                    className={
                      item.urgency === "Sangat Segera"
                        ? "border-destructive/40 text-destructive bg-destructive/10 text-[10px]"
                        : "text-[10px]"
                    }
                  >
                    {item.urgency}
                  </Badge>
                </td>
                <td className="py-2.5 text-right space-x-1">
                  <button className="rounded p-1 text-muted-foreground hover:text-primary hover:bg-muted">
                    <Eye className="h-3.5 w-3.5" />
                  </button>
                  <button className="rounded p-1 text-muted-foreground hover:text-primary hover:bg-muted">
                    <FileSpreadsheet className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
