import * as React from "react";
import { Badge } from "@/components/ui/badge";

export type StatusType =
  | "draft"
  | "pending"
  | "processing"
  | "approved"
  | "rejected"
  | "archived";

export interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

const statusConfig: Record<
  StatusType,
  { label: string; variant: "outline" | "secondary" | "warning" | "success" | "destructive" | "default" }
> = {
  draft: { label: "Draf", variant: "secondary" },
  pending: { label: "Menunggu", variant: "warning" },
  processing: { label: "Diproses", variant: "default" },
  approved: { label: "Disetujui", variant: "success" },
  rejected: { label: "Ditolak", variant: "destructive" },
  archived: { label: "Diarsipkan", variant: "outline" },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status] || { label: status, variant: "secondary" };
  return (
    <Badge variant={config.variant} className={className}>
      {config.label}
    </Badge>
  );
}
