"use client";

import * as React from "react";
import { LayoutDashboard, Inbox, Send, GitPullRequest, ShieldCheck } from "lucide-react";
import { Section } from "@/components/shared/section";
import { ProductMockup } from "@/components/product/product-mockup";

export function ProductPreview() {
  const [activeTab, setActiveTab] = React.useState<
    "dashboard" | "incoming-mail" | "outgoing-mail" | "disposition" | "approval"
  >("dashboard");

  const tabs = [
    { id: "dashboard", label: "Dashboard Pusat", icon: LayoutDashboard },
    { id: "incoming-mail", label: "Surat Masuk", icon: Inbox },
    { id: "outgoing-mail", label: "Surat Keluar", icon: Send },
    { id: "disposition", label: "Lembar Disposisi", icon: GitPullRequest },
    { id: "approval", label: "Persetujuan Naskah", icon: ShieldCheck },
  ] as const;

  return (
    <Section
      id="preview"
      eyebrow="Tinjauan Antarmuka"
      title="Eksplorasi Antarmuka Sistem yang Intuitif"
      description="Dirancang dengan mengutamakan kemudahan navigasi bagi staf sekretariat dan kecepatan pengambilan keputusan bagi pimpinan."
    >
      <div className="space-y-6">
        {/* Tab Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-border pb-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted/70 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Mockup Viewport */}
        <div className="rounded-2xl border border-border/80 bg-background/50 p-2 sm:p-4 shadow-xl">
          <ProductMockup variant={activeTab} />
        </div>
      </div>
    </Section>
  );
}
