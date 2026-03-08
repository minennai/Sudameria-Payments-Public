import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusIndicator } from "./StatusIndicator";
import { STATUSES, type PaymentBatch, isBatchOverdue, daysUntilDue } from "@/lib/paymentData";
import { Building2, FileText, Calendar, DollarSign, AlertTriangle, Hash } from "lucide-react";

interface BatchCardProps {
  batch: PaymentBatch;
  onAdvance: (id: string) => void;
  onSelect: (id: string) => void;
}

export function BatchCard({ batch, onAdvance, onSelect }: BatchCardProps) {
  const currentStatus = STATUSES.find((s) => s.key === batch.status);
  const isLastStatus = batch.status === STATUSES[STATUSES.length - 1].key;
  const days = daysUntilDue(batch.dueDate);
  const isOverdue = isBatchOverdue(batch);

  return (
    <Card
      className={`group transition-all hover:shadow-md cursor-pointer ${
        isLastStatus ? "opacity-60" : isOverdue ? "border-destructive/40" : ""
      }`}
      onClick={() => onSelect(batch.id)}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-xs text-muted-foreground flex items-center gap-1">
                <Hash className="h-3 w-3" />
                {batch.sudameriaFile}
              </span>
              <Badge
                variant="outline"
                className="text-[10px] uppercase tracking-wider text-white border-0"
                style={{ backgroundColor: currentStatus?.color }}
              >
                {currentStatus?.shortLabel}
              </Badge>
            </div>
            <h3 className="text-base font-semibold flex items-center gap-1.5">
              <Building2 className="h-4 w-4 text-muted-foreground" />
              {batch.travelAgency}
            </h3>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold tabular-nums flex items-center gap-1">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              {batch.totalUSD.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <StatusIndicator currentStatus={batch.status} />

        {isOverdue && (
          <div className="flex items-center gap-2 text-xs px-2.5 py-1.5 rounded-md bg-destructive/10 text-destructive">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            <span className="font-medium">Overdue for 1C allocation by {Math.abs(days!)} day(s)</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <FileText className="h-3.5 w-3.5" />
            <span>{batch.invoices.length} invoice(s)</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" />
            <span>1C deadline: {batch.dueDate || "—"}</span>
          </div>
        </div>

        {batch.notes && (
          <p className="text-xs text-muted-foreground bg-muted/50 rounded-md p-2 italic">
            {batch.notes}
          </p>
        )}

        {!isLastStatus && (
          <button
            onClick={(e) => { e.stopPropagation(); onAdvance(batch.id); }}
            className="w-full py-1.5 text-xs font-medium rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
          >
            Advance to next step →
          </button>
        )}
      </CardContent>
    </Card>
  );
}
