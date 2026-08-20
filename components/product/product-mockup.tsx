import * as React from "react";
import { cn } from "@/lib/utils";
import { DashboardMockup } from "./dashboard-mockup";
import { IncomingMailMockup } from "./incoming-mail-mockup";
import { OutgoingMailMockup } from "./outgoing-mail-mockup";
import { DispositionMockup } from "./disposition-mockup";
import { ApprovalMockup } from "./approval-mockup";

export interface ProductMockupProps {
  variant:
    | "dashboard"
    | "incoming-mail"
    | "outgoing-mail"
    | "disposition"
    | "archive"
    | "approval";
  className?: string;
}

export function ProductMockup({ variant, className }: ProductMockupProps) {
  return (
    <div className={cn("w-full transition-all duration-300", className)}>
      {variant === "dashboard" && <DashboardMockup />}
      {variant === "incoming-mail" && <IncomingMailMockup />}
      {variant === "outgoing-mail" && <OutgoingMailMockup />}
      {variant === "disposition" && <DispositionMockup />}
      {variant === "approval" && <ApprovalMockup />}
      {variant === "archive" && <IncomingMailMockup />}
    </div>
  );
}
