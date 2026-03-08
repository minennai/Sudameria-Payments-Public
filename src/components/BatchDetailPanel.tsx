import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { StatusIndicator } from "./StatusIndicator";
import { STATUSES, type PaymentBatch, daysUntilDue, isBatchOverdue } from "@/lib/paymentData";
import { Building2, Hash, Calendar, DollarSign, AlertTriangle } from "lucide-react";

interface BatchDetailPanelProps {
  batch: PaymentBatch;
  onClose: () => void;
  onAdvance: (id: string) => void;
  onRegress: (id: string) => void;
}

export function BatchDetailPanel({ batch, onClose, onAdvance, onRegress }: BatchDetailPanelProps) {
  const currentStatus = STATUSES.find((s) => s.key === batch.status);
  const isLastStatus = batch.status === STATUSES[STATUSES.length - 1].key;
  const isFirstStatus = batch.status === STATUSES[0].key;
  const isOverdue = isBatchOverdue(batch);
  const invoiceTotal = batch.invoices.reduce((s, inv) => s + inv.invoiceAmountUSD, 0);

  return (
    <Dialog open onOpenChange={() => onClose()}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2 flex-wrap">
            <Hash className="h-4 w-4 text-muted-foreground" />
            <span className="font-mono text-sm">{batch.sudameriaFile}</span>
            <Badge variant={isLastStatus ? "secondary" : "default"} className="text-[10px] uppercase">
              {currentStatus?.label}
            </Badge>
            {isOverdue && (
              <Badge variant="destructive" className="text-[10px] gap-1">
                <AlertTriangle className="h-3 w-3" />
                Overdue
              </Badge>
            )}
          </div>
          <DialogTitle className="flex items-center gap-2 text-lg">
            <Building2 className="h-5 w-5 text-muted-foreground" />
            {batch.travelAgency}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Summary */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground">Batch Total</p>
              <p className="text-lg font-bold font-mono">${batch.totalUSD.toLocaleString()}</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground">Invoices</p>
              <p className="text-lg font-bold">{batch.invoices.length}</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground">Invoice Sum</p>
              <p className="text-lg font-bold font-mono">${invoiceTotal.toLocaleString()}</p>
            </div>
          </div>

          <StatusIndicator currentStatus={batch.status} />

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              1C deadline: {batch.dueDate || "—"}
            </span>
            <span>Updated: {batch.updatedAt}</span>
          </div>

          {batch.notes && (
            <p className="text-sm text-muted-foreground bg-muted/50 rounded-md p-3 italic">{batch.notes}</p>
          )}

          {/* Invoice table */}
          <div className="border rounded-lg overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Invoice #</th>
                  <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Booking</th>
                  <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Traveler</th>
                  <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Service</th>
                  <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Dest.</th>
                  <th className="text-right py-2 px-3 text-xs font-medium text-muted-foreground">Amount USD</th>
                </tr>
              </thead>
              <tbody>
                {batch.invoices.map((inv) => (
                  <tr key={inv.invoiceNumber} className="border-b last:border-0 hover:bg-muted/30">
                    <td className="py-1.5 px-3 font-mono text-xs">{inv.invoiceNumber}</td>
                    <td className="py-1.5 px-3 font-mono text-xs">{inv.bookingNumber}</td>
                    <td className="py-1.5 px-3 text-xs">{inv.travelerSurname}, {inv.travelerName}</td>
                    <td className="py-1.5 px-3 text-xs truncate max-w-[180px]">{inv.service}</td>
                    <td className="py-1.5 px-3 text-xs">{inv.destination}</td>
                    <td className="py-1.5 px-3 text-right font-mono text-xs">${inv.invoiceAmountUSD.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 font-semibold">
                  <td colSpan={5} className="py-2 px-3 text-xs">Total</td>
                  <td className="py-2 px-3 text-right font-mono text-xs">${invoiceTotal.toLocaleString()}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="flex gap-2">
            {!isFirstStatus && (
              <button
                onClick={() => onRegress(batch.id)}
                className="flex-1 py-2 text-sm font-medium rounded-md bg-muted text-muted-foreground hover:bg-muted/80 transition-colors"
              >
                ← Go back
              </button>
            )}
            {!isLastStatus && (
              <button
                onClick={() => onAdvance(batch.id)}
                className="flex-1 py-2 text-sm font-medium rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
              >
                Advance to next step →
              </button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
