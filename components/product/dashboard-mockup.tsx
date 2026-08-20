import * as React from "react";
import {
  FileText,
  Send,
  GitPullRequest,
  CheckCircle2,
  Calendar,
  Clock,
  ArrowUpRight,
  UserCheck,
  TrendingUp,
} from "lucide-react";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";

export function DashboardMockup() {
  const stats = [
    {
      title: "Surat Masuk Aktif",
      value: "142",
      change: "+12% bln ini",
      icon: FileText,
      trend: "up",
    },
    {
      title: "Menunggu Disposisi",
      value: "9",
      change: "4 butuh tindakan",
      icon: GitPullRequest,
      trend: "warning",
    },
    {
      title: "Persetujuan Naskah",
      value: "15",
      change: "2 mendesak",
      icon: CheckCircle2,
      trend: "warning",
    },
    {
      title: "Surat Keluar Terbit",
      value: "86",
      change: "Bulan berjalan",
      icon: Send,
      trend: "neutral",
    },
  ];

  const recentLetters = [
    {
      code: "048/DPP-SET/IX/2026",
      sender: "DPW Jawa Barat",
      subject: "Laporan Evaluasi Rapat Kerja Daerah dan Usulan SK DPC",
      date: "Hari ini, 09:30",
      status: "pending" as const,
      recipient: "Sekretaris Jenderal",
    },
    {
      code: "112/EXT-KPU/IX/2026",
      sender: "Komisi Pemilihan Umum RI",
      subject: "Penyampaian Jadwal Verifikasi Faktual Dokumen Partai",
      date: "Kemarin, 14:15",
      status: "processing" as const,
      recipient: "Ketua Umum & Bappilu",
    },
    {
      code: "089/DPP-SK/VIII/2026",
      sender: "Bidang Organisasi & Keanggotaan",
      subject: "Draf Surat Keputusan Pengesahan Pengurus DPC Kabupaten Bogor",
      date: "18 Agu 2026",
      status: "approved" as const,
      recipient: "Ketua Bidang OKK",
    },
    {
      code: "044/DPP-INST/VIII/2026",
      sender: "DPP Partai",
      subject: "Instruksi Konsolidasi Nasional dan Koordinasi Pilkada Serentak",
      date: "15 Agu 2026",
      status: "archived" as const,
      recipient: "Seluruh DPW & DPC",
    },
  ];

  const upcomingAgendas = [
    {
      time: "13:30 - 15:30",
      title: "Rapat Pleno Dewan Pimpinan Pusat",
      location: "Ruang Rapat Utama & Daring",
      host: "Sekretariat Jenderal",
    },
    {
      time: "16:00 - 17:30",
      title: "Audiensi Pengurus DPW Kalimantan Timur",
      location: "Ruang Tamu Pimpinan DPP",
      host: "Ketua Harian",
    },
  ];

  return (
    <div className="w-full rounded-xl border border-border bg-card text-card-foreground shadow-xl overflow-hidden font-sans">
      {/* Window Mockup Chrome Header */}
      <div className="flex items-center justify-between border-b border-border bg-muted/70 px-4 py-3">
        <div className="flex items-center space-x-2">
          <div className="h-3 w-3 rounded-full bg-red-500/80" />
          <div className="h-3 w-3 rounded-full bg-amber-500/80" />
          <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
          <span className="ml-2 text-xs font-medium text-muted-foreground hidden sm:inline-block">
            PartaiOS Portal — Dashboard Pengurus Pusat (DPP)
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="text-[10px] uppercase font-mono tracking-wider border-primary/40 bg-primary/10 text-primary">
            Akses: DPP Pusat
          </Badge>
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
        </div>
      </div>

      {/* App Workspace */}
      <div className="p-4 sm:p-6 space-y-6">
        {/* Top Summary Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-border/50 pb-4">
          <div>
            <h4 className="text-lg font-bold text-foreground">Ringkasan Tata Kelola Administrasi</h4>
            <p className="text-xs text-muted-foreground">Periode aktif: Agustus 2026 • Sinkronisasi berkas otomatis</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5 text-primary" />
            <span>Terakhir diperbarui: Baru saja</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="rounded-lg border border-border bg-background p-3.5 sm:p-4 transition-all hover:border-primary/50"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground truncate">{stat.title}</span>
                  <div className="rounded-md bg-muted p-1.5 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">{stat.value}</span>
                  <span className="text-[11px] font-medium text-muted-foreground flex items-center gap-0.5">
                    <TrendingUp className="h-3 w-3 text-emerald-500" />
                    {stat.change}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* 2-Column Section: Letters Table + Agenda/Disposisi sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Table: Recent Letters */}
          <div className="lg:col-span-2 rounded-lg border border-border bg-background p-4 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-border">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" />
                <h5 className="text-sm font-semibold text-foreground">Naskah Dinas & Surat Terbaru</h5>
              </div>
              <span className="text-xs font-medium text-primary hover:underline cursor-pointer flex items-center gap-0.5">
                Lihat Semua <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border/60 text-muted-foreground font-medium">
                    <th className="pb-2 font-medium">No. Surat & Asal</th>
                    <th className="pb-2 font-medium hidden sm:table-cell">Perihal</th>
                    <th className="pb-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {recentLetters.map((letter, idx) => (
                    <tr key={idx} className="group hover:bg-muted/40 transition-colors">
                      <td className="py-2.5 pr-2">
                        <div className="font-mono font-medium text-foreground text-[11px]">{letter.code}</div>
                        <div className="text-[11px] text-muted-foreground">{letter.sender}</div>
                      </td>
                      <td className="py-2.5 pr-2 hidden sm:table-cell max-w-[220px]">
                        <p className="truncate text-foreground/90 font-normal">{letter.subject}</p>
                        <span className="text-[10px] text-muted-foreground">{letter.recipient}</span>
                      </td>
                      <td className="py-2.5">
                        <StatusBadge status={letter.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column: Upcoming Agenda & Disposisi Quick Action */}
          <div className="space-y-4">
            <div className="rounded-lg border border-border bg-background p-4 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-border">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <h5 className="text-sm font-semibold text-foreground">Agenda Kegiatan</h5>
                </div>
                <span className="text-[11px] text-muted-foreground">Hari Ini</span>
              </div>

              <div className="space-y-2.5">
                {upcomingAgendas.map((agenda, i) => (
                  <div key={i} className="rounded-md border border-border/60 bg-muted/30 p-2.5 text-xs">
                    <div className="font-semibold text-foreground">{agenda.title}</div>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-muted-foreground">
                      <span className="text-primary font-mono">{agenda.time}</span>
                      <span>{agenda.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-border/80 bg-primary/5 p-4 space-y-2 border-l-4 border-l-primary">
              <div className="flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-primary" />
                <h5 className="text-xs font-bold text-foreground">Disposisi Menunggu Tindak Lanjut</h5>
              </div>
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                Surat usulan kepengurusan wilayah membutuhkan persetujuan Wakil Ketua Umum sebelum pukul 17:00 WIB.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
