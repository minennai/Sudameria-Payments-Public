import { Card } from "@/components/ui/card";
import type { PaymentBatch } from "@/lib/paymentData";
import { STATUSES, daysUntilDue, isBatchOverdue } from "@/lib/paymentData";
import { Clock, CheckCircle, AlertCircle, FileText } from "lucide-react";

interface StatsBarProps {
  batches: PaymentBatch[];
}

export function StatsBar({ batches }: StatsBarProps) {
  const lastStatus = STATUSES[STATUSES.length - 1].key;
  const active = batches.filter((b) => b.status !== lastStatus);
  const completed = batches.filter((b) => b.status === lastStatus);
  const totalActiveUSD = active.reduce((s, b) => s + b.totalUSD, 0);
  const totalInvoices = batches.reduce((s, b) => s + b.invoices.length, 0);
  const overdue = active.filter((b) => isBatchOverdue(b));

  const stats = [
    {
      label: "Active batches",
      value: active.length.toString(),
      sub: `$${totalActiveUSD.toLocaleString("en-US", { minimumFractionDigits: 2 })} total`,
      icon: Clock,
    },
    {
      label: "Total invoices",
      value: totalInvoices.toString(),
      sub: `Across ${batches.length} batches`,
      icon: FileText,
    },
    {
      label: "Overdue",
      value: overdue.length.toString(),
      sub: overdue.length > 0 ? "Past due date" : "All on track",
      icon: AlertCircle,
      highlight: overdue.length > 0,
    },
    {
      label: "Completed",
      value: completed.length.toString(),
      sub: completed.length > 0 ? `$${completed.reduce((s, b) => s + b.totalUSD, 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}` : "None yet",
      icon: CheckCircle,
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat) => (
        <Card
          key={stat.label}
          className={`p-4 ${
            "highlight" in stat && stat.highlight
              ? "border-destructive/30 bg-destructive/5"
              : ""
          }`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              <p className="text-2xl font-bold mt-1">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{stat.sub}</p>
            </div>
            <stat.icon className={`h-5 w-5 ${"highlight" in stat && stat.highlight ? "text-destructive" : "text-muted-foreground/50"}`} />
          </div>
        </Card>
      ))}
    </div>
  );
}
