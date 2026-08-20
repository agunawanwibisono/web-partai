import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/80 bg-muted/20 py-12 text-sm text-muted-foreground">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2 font-bold text-foreground">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground font-black text-sm">
                P
              </div>
              <span className="text-base font-extrabold">
                Partai<span className="text-primary">OS</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-sm leading-relaxed">
              Sistem administrasi dan persuratan dinas terpadu untuk organisasi partai politik modern. Mewujudkan tata kelola organisasi yang transparan, akuntabel, dan rapi.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-3">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2 text-xs">
              {SITE_CONFIG.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-foreground transition-colors hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-3">
              Layanan & Hubungi Kami
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="#request-demo" className="text-primary font-medium hover:underline">
                  Jadwalkan Demo Produk
                </Link>
              </li>
              <li>
                <span>Email: kontak@partaios.id</span>
              </li>
              <li>
                <span>Layanan Bantuan Sekretariat</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/60 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-4">
          <p>© {currentYear} PartaiOS. Seluruh hak cipta dilindungi.</p>
          <div className="flex items-center space-x-4">
            <span className="hover:text-foreground">Kebijakan Privasi</span>
            <span>•</span>
            <span className="hover:text-foreground">Ketentuan Penggunaan</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
