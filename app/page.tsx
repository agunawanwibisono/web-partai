import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { ContextStrip } from "@/components/landing/context-strip";
import { Features } from "@/components/landing/features";
import { Workflow } from "@/components/landing/workflow";
import { ProductPreview } from "@/components/landing/product-preview";
import { OrganizationalBenefits } from "@/components/landing/organizational-benefits";
import { RequestDemo } from "@/components/landing/request-demo";
import { FAQ } from "@/components/landing/faq";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <Hero />
        <ContextStrip />
        <Features />
        <Workflow />
        <ProductPreview />
        <OrganizationalBenefits />
        <RequestDemo />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
