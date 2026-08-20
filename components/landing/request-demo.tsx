import * as React from "react";
import { CheckCircle, Clock } from "lucide-react";
import { Section } from "@/components/shared/section";
import { RequestDemoForm } from "./request-demo-form";

export function RequestDemo() {
  return (
    <Section
      id="request-demo"
      eyebrow="Konsultasi & Demonstrasi"
      title="Jadwalkan Sesi Demonstrasi Langsung"
      description="Pelajari bagaimana PartaiOS dapat menertibkan administrasi surat menyurat dan mempercepat koordinasi di seluruh struktur kepengurusan Anda."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: What you will get during demo */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-border bg-card p-6 space-y-4">
            <h3 className="text-lg font-bold text-foreground">
              Apa yang akan Anda dapatkan dalam sesi demo?
            </h3>

            <div className="space-y-3.5">
              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <CheckCircle className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-foreground">
                    Simulasi Alur Persuratan Nyata
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                    Uji coba langsung pembuatan naskah dinas, alur verifikasi tanda tangan, dan penerusan lembar disposisi.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <CheckCircle className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-foreground">
                    Penyesuaian Struktur & Kode Wilayah
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                    Konsultasi pemetaan kode penomoran surat dan tingkatan cabang sesuai regulasi internal partai Anda.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <CheckCircle className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-foreground">
                    Tata Cara Migrasi Arsip Fisik
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                    Panduan mendigitalkan dokumen penting lampau dan SK kepengurusan agar aman tersimpan.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-border/80 bg-muted/40 p-3.5 text-xs text-muted-foreground flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary shrink-0" />
              <span>Respon cepat dalam 1x24 jam kerja oleh tim implementasi teknis.</span>
            </div>
          </div>
        </div>

        {/* Right Side: Demo Request Form */}
        <div className="lg:col-span-7 rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xl">
          <RequestDemoForm />
        </div>
      </div>
    </Section>
  );
}
