"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, ChevronRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/constants";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight text-foreground group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-black text-lg shadow-sm transition-transform group-hover:scale-105">
            P
          </div>
          <div className="flex flex-col">
            <span className="text-base font-extrabold leading-none text-foreground">
              Partai<span className="text-primary">OS</span>
            </span>
            <span className="text-[10px] text-muted-foreground font-medium leading-tight">
              Sistem Tata Kelola Administrasi
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {SITE_CONFIG.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-muted-foreground transition-colors hover:text-foreground hover:underline underline-offset-4"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right CTA + Theme Toggle */}
        <div className="hidden md:flex items-center space-x-3">
          <ThemeToggle />
          <Button asChild size="sm">
            <Link href="#request-demo" className="flex items-center gap-1">
              Request Demo <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="sm"
            className="h-9 w-9 p-0"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Tutup navigasi" : "Buka navigasi"}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </Container>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-border bg-background px-4 py-4 md:hidden animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-3">
            {SITE_CONFIG.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-muted"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <Button asChild className="w-full" size="md">
                <Link href="#request-demo" onClick={() => setMobileMenuOpen(false)}>
                  Request Demo
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
