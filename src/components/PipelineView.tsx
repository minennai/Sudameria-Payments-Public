import { STATUSES, type PaymentBatch, isBatchOverdue } from "@/lib/paymentData";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Clock, FileText } from "lucide-react";

interface PipelineViewProps {
  batches: PaymentBatch[];
  onSelectBatch: (id: string) => void;
}

export function PipelineView({ batches, onSelectBatch }: PipelineViewProps) {
  return (
    <div className="flex-1 min-h-0">
      {/* Horizontal scroll stays at bottom of this full-height pane */}
      <div className="h-full min-h-0 overflow-x-auto">
        <div
          className="grid gap-3 h-full min-h-0"
          style={{ gridTemplateColumns: `repeat(${STATUSES.length}, minmax(220px, 1fr))` }}
        >
          {STATUSES.map((status) => {
            const columnBatches = batches.filter((b) => b.status === status.key);
            const totalAmount = columnBatches.reduce((sum, b) => sum + b.totalUSD, 0);

            return (
              <div key={status.key} className="flex flex-col min-h-0 gap-2">
                <div className="shrink-0 sticky top-0 z-10 bg-background pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: status.color }} />
                      <span className="text-[11px] font-semibold truncate">{status.shortLabel}</span>
                    </div>
                    <Badge variant="secondary" className="text-[10px] shrink-0">
                      {columnBatches.length}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground font-mono mt-1">
                    ${totalAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </div>
                </div>

                {/* Scales: many batches scroll within each status column */}
                <div className="flex-1 min-h-0 overflow-y-auto space-y-1.5 pr-1">
                  {columnBatches.map((batch) => {
                    const isOverdue = isBatchOverdue(batch);
                    return (
                      <div
                        key={batch.id}
                        onClick={() => onSelectBatch(batch.id)}
                        className={`bg-card border rounded-lg p-2.5 space-y-1 shadow-sm hover:shadow-md transition-shadow cursor-pointer ${
                          isOverdue ? "border-destructive/40" : ""
                        }`}
                        style={{ borderTopColor: status.color, borderTopWidth: 2 }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium truncate">{batch.travelAgency}</span>
                          <span className="text-[10px] font-mono text-muted-foreground">{batch.sudameriaFile}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-semibold">${batch.totalUSD.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[9px] text-muted-foreground flex items-center gap-0.5">
                            <FileText className="h-2.5 w-2.5" />
                            {batch.invoices.length} inv.
                          </span>
                          {isOverdue && (
                            <span className="text-[9px] text-destructive flex items-center gap-0.5">
                              <AlertTriangle className="h-2.5 w-2.5" />
                              Overdue
                            </span>
                          )}
                          {batch.dueDate && !isOverdue && batch.status !== STATUSES[STATUSES.length - 1].key && (
                            <span className="text-[9px] text-muted-foreground flex items-center gap-0.5">
                              <Clock className="h-2.5 w-2.5" /> {batch.dueDate}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  {columnBatches.length === 0 && (
                    <div className="flex items-center justify-center h-20 text-[10px] text-muted-foreground border border-dashed rounded-lg">
                      No batches
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
