import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { TripStatus, InquiryStatus } from "@/lib/types";

const tripStatusConfig: Record<TripStatus, { label: string; variant: "default" | "secondary" | "success" | "warning" | "info" | "muted" | "destructive" | "outline" }> = {
  lead: { label: "Lead", variant: "muted" },
  planning: { label: "Planning", variant: "info" },
  quoted: { label: "Quoted", variant: "secondary" },
  awaiting_deposit: { label: "Awaiting Deposit", variant: "warning" },
  booked: { label: "Booked", variant: "success" },
  final_payment_due: { label: "Final Payment Due", variant: "warning" },
  traveling_soon: { label: "Traveling Soon", variant: "default" },
  completed: { label: "Completed", variant: "success" },
  cancelled: { label: "Cancelled", variant: "destructive" },
};

const inquiryStatusConfig: Record<InquiryStatus, { label: string; variant: "default" | "secondary" | "success" | "warning" | "info" | "muted" | "destructive" | "outline" }> = {
  new: { label: "New", variant: "info" },
  contacted: { label: "Contacted", variant: "secondary" },
  waiting_client: { label: "Waiting for Client", variant: "warning" },
  quote_prepared: { label: "Quote Prepared", variant: "default" },
  booked: { label: "Booked", variant: "success" },
  lost: { label: "Lost", variant: "destructive" },
  follow_up_needed: { label: "Follow-Up Needed", variant: "warning" },
};

interface TripStatusBadgeProps {
  status: TripStatus;
  className?: string;
}

interface InquiryStatusBadgeProps {
  status: InquiryStatus;
  className?: string;
}

export function TripStatusBadge({ status, className }: TripStatusBadgeProps) {
  const config = tripStatusConfig[status];
  return (
    <Badge variant={config.variant} className={cn("text-xs", className)}>
      {config.label}
    </Badge>
  );
}

export function InquiryStatusBadge({ status, className }: InquiryStatusBadgeProps) {
  const config = inquiryStatusConfig[status];
  return (
    <Badge variant={config.variant} className={cn("text-xs", className)}>
      {config.label}
    </Badge>
  );
}
