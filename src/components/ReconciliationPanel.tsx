import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface InvoiceRow {
  invoiceNumber: string;
  ratehawkAmount: string;
  sudameriaAmount: string;
  status: "pending" | "match" | "mismatch";
}

export function ReconciliationPanel() {
  const { toast } = useToast();
  const [rows, setRows] = useState<InvoiceRow[]>([
    { invoiceNumber: "INV-2024-1501", ratehawkAmount: "2500.00", sudameriaAmount: "2500.00", status: "match" },
    { invoiceNumber: "INV-2024-1502", ratehawkAmount: "1750.00", sudameriaAmount: "1750.00", status: "match" },
    { invoiceNumber: "", ratehawkAmount: "", sudameriaAmount: "", status: "pending" },
  ]);

  const updateRow = (index: number, field: keyof InvoiceRow, value: string) => {
    setRows((prev) =>
      prev.map((row, i) => {
        if (i !== index) return row;
        const updated = { ...row, [field]: value };
        if (field === "ratehawkAmount" || field === "sudameriaAmount") {
          const rh = parseFloat(field === "ratehawkAmount" ? value : updated.ratehawkAmount);
          const sd = parseFloat(field === "sudameriaAmount" ? value : updated.sudameriaAmount);
          if (!isNaN(rh) && !isNaN(sd)) {
            updated.status = Math.abs(rh - sd) < 0.01 ? "match" : "mismatch";
          } else {
            updated.status = "pending";
          }
        }
        return updated;
      })
    );
  };

  const addRow = () => {
    setRows((prev) => [...prev, { invoiceNumber: "", ratehawkAmount: "", sudameriaAmount: "", status: "pending" }]);
  };

  const totalRH = rows.reduce((s, r) => s + (parseFloat(r.ratehawkAmount) || 0), 0);
  const totalSD = rows.reduce((s, r) => s + (parseFloat(r.sudameriaAmount) || 0), 0);
  const diff = totalRH - totalSD;
  const allMatch = rows.filter((r) => r.invoiceNumber).every((r) => r.status === "match");

  const handleExport = () => {
    const csv = [
      "Invoice Number,RateHawk Amount,Sudameria Amount,Status",
      ...rows
        .filter((r) => r.invoiceNumber)
        .map((r) => `${r.invoiceNumber},${r.ratehawkAmount},${r.sudameriaAmount},${r.status}`),
      `,,Total RateHawk,${totalRH.toFixed(2)}`,
      `,,Total Sudameria,${totalSD.toFixed(2)}`,
      `,,Difference,${diff.toFixed(2)}`,
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `reconciliation_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: "Exported",
      description: "CSV file downloaded successfully.",
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Invoice Reconciliation</CardTitle>
          <div className="flex items-center gap-2">
            {allMatch && rows.some((r) => r.invoiceNumber) ? (
              <Badge className="stage-badge-done border">
                <Check className="h-3 w-3 mr-1" /> All matched
              </Badge>
            ) : (
              <Badge className="stage-badge-warning border">
                <AlertTriangle className="h-3 w-3 mr-1" /> Review differences
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 pr-3 font-medium text-muted-foreground">Invoice #</th>
                <th className="text-right py-2 px-3 font-medium text-muted-foreground">RateHawk (USD)</th>
                <th className="text-right py-2 px-3 font-medium text-muted-foreground">Sudameria (USD)</th>
                <th className="text-center py-2 pl-3 font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="border-b last:border-0">
                  <td className="py-1.5 pr-3">
                    <Input
                      value={row.invoiceNumber}
                      onChange={(e) => updateRow(i, "invoiceNumber", e.target.value)}
                      placeholder="INV-XXXX-XXXX"
                      className="h-8 font-mono text-xs"
                    />
                  </td>
                  <td className="py-1.5 px-3">
                    <Input
                      value={row.ratehawkAmount}
                      onChange={(e) => updateRow(i, "ratehawkAmount", e.target.value)}
                      placeholder="0.00"
                      className="h-8 text-right font-mono text-xs"
                      type="number"
                      step="0.01"
                    />
                  </td>
                  <td className="py-1.5 px-3">
                    <Input
                      value={row.sudameriaAmount}
                      onChange={(e) => updateRow(i, "sudameriaAmount", e.target.value)}
                      placeholder="0.00"
                      className="h-8 text-right font-mono text-xs"
                      type="number"
                      step="0.01"
                    />
                  </td>
                  <td className="py-1.5 pl-3 text-center">
                    {row.status === "match" && row.invoiceNumber ? (
                      <Check className="h-4 w-4 text-accent mx-auto" />
                    ) : row.status === "mismatch" ? (
                      <X className="h-4 w-4 text-destructive mx-auto" />
                    ) : (
                      <span className="text-muted-foreground text-xs">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 font-semibold">
                <td className="py-2 pr-3">Total</td>
                <td className="py-2 px-3 text-right font-mono">${totalRH.toFixed(2)}</td>
                <td className="py-2 px-3 text-right font-mono">${totalSD.toFixed(2)}</td>
                <td className="py-2 pl-3 text-center">
                  {Math.abs(diff) < 0.01 ? (
                    <Check className="h-4 w-4 text-accent mx-auto" />
                  ) : (
                    <span className="text-xs text-destructive font-mono">${diff.toFixed(2)}</span>
                  )}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={addRow}>
            + Add row
          </Button>
          <Button size="sm" onClick={handleExport}>
            Export CSV
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
