import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ShieldCheck, FileCheck, Layers } from "lucide-react";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { DashboardMockup } from "@/components/product/dashboard-mockup";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24 border-b border-border/40">
      {/* Background subtle radial highlight */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[450px] w-[600px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />

      <Container>
        <div className="mx-auto max-w-4xl text-center space-y-6">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            <span>Platform Tata Kelola Administrasi & Persuratan Partai Politik</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl md:leading-[1.15]">
            Administrasi Cepat, Terstruktur, & Terpusat untuk Seluruh Tingkatan Pengurus
          </h1>

          {/* Description */}
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            Kelola surat masuk, surat keluar, lembar disposisi pimpinan, repositori SK, agenda rapat, dan persetujuan naskah dinas dalam satu ekosistem aman dari DPP hingga Cabang.
          </p>

          {/* CTA Group */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button asChild size="lg" className="w-full sm:w-auto font-bold text-base">
              <Link href="#request-demo" className="flex items-center gap-2">
                Request Demo <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto font-medium">
              <Link href="#fitur">Pelajari Fitur Sistem</Link>
            </Button>
          </div>

          {/* Value Props Micro badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <FileCheck className="h-4 w-4 text-primary" /> Kode Penomoran Surat Otomatis
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-primary" /> Hak Akses Berjenjang DPP-DPW-DPC
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-primary" /> Audit Trail & Enkripsi Berkas
            </span>
          </div>
        </div>

        {/* Hero Visual Area: Dashboard Mockup + Higgsfield Visual */}
        <div className="mt-12 md:mt-16 space-y-6">
          <div className="relative rounded-2xl p-1 sm:p-2 bg-gradient-to-b from-border/80 via-border/20 to-transparent shadow-2xl">
            <DashboardMockup />
          </div>

          {/* Higgsfield Hero Supportive Graphic Asset */}
          <div className="relative w-full overflow-hidden rounded-xl border border-border bg-muted/30 aspect-[21/9]">
            <Image
              src="/images/hero/hero-abstract.png"
              alt="Visualisasi abstrak sistem persuratan digital terpusat"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent flex items-end p-6">
              <p className="text-xs sm:text-sm font-medium text-foreground max-w-md">
                Arsitektur naskah dinas digital yang menghubungkan koordinasi pimpinan dengan ribuan pengurus di seluruh Indonesia.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
