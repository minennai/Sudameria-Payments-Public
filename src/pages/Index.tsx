import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatsBar } from "@/components/StatsBar";
import { PipelineView } from "@/components/PipelineView";
import { BatchCard } from "@/components/BatchCard";
import { BatchDetailPanel } from "@/components/BatchDetailPanel";
import { STATUSES, SAMPLE_BATCHES, type PaymentBatch, type BatchStatus, type Invoice } from "@/lib/paymentData";
import { LayoutGrid, List, FileSpreadsheet, CircleDollarSign, Plus, X, Check, Users, Pencil, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const EMPTY_INVOICE_ROW = {
  invoiceNumber: "",
  operator: "",
  travelAgency: "",
  bookingNumber: "",
  sudameriaFile: "",
  service: "",
  idType: "",
  idNumber: "",
  travelerSurname: "",
  travelerName: "",
  travelDate: "",
  residenceCountry: "",
  destination: "",
  idEmittingCountry: "",
  exactAmountUSD: "",
  invoiceAmountUSD: "",
  dueDate: "",
};

const Index = () => {
  const [batches, setBatches] = useState<PaymentBatch[]>(SAMPLE_BATCHES);
  const [selectedBatchId, setSelectedBatchId] = useState<string | null>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  const advanceStatus = (id: string) => {
    setBatches((prev) =>
      prev.map((b) => {
        if (b.id !== id) return b;
        const currentIndex = STATUSES.findIndex((s) => s.key === b.status);
        if (currentIndex < STATUSES.length - 1) {
          const nextStatus = STATUSES[currentIndex + 1];
          toast({
            title: `${b.travelAgency} · ${b.sudameriaFile}`,
            description: `Advanced to: ${nextStatus.label}`,
          });
          return {
            ...b,
            status: nextStatus.key,
            updatedAt: new Date().toISOString().slice(0, 10),
          };
        }
        return b;
      })
    );
  };

  const regressStatus = (id: string) => {
    setBatches((prev) =>
      prev.map((b) => {
        if (b.id !== id) return b;
        const currentIndex = STATUSES.findIndex((s) => s.key === b.status);
        if (currentIndex > 0) {
          const prevStatus = STATUSES[currentIndex - 1];
          toast({
            title: `${b.travelAgency} · ${b.sudameriaFile}`,
            description: `Reverted to: ${prevStatus.label}`,
          });
          return {
            ...b,
            status: prevStatus.key,
            updatedAt: new Date().toISOString().slice(0, 10),
          };
        }
        return b;
      })
    );
  };

  const addInvoice = (row: typeof EMPTY_INVOICE_ROW) => {
    const fileNum = row.sudameriaFile.trim();
    if (!fileNum || !row.invoiceNumber.trim()) {
      toast({ title: "Missing fields", description: "Invoice # and Sudameria File are required.", variant: "destructive" });
      return false;
    }

    const newInvoice: Invoice = {
      invoiceNumber: row.invoiceNumber.trim(),
      bookingNumber: row.bookingNumber.trim(),
      sudameriaFile: fileNum,
      service: row.service.trim(),
      travelerName: row.travelerName.trim(),
      travelerSurname: row.travelerSurname.trim(),
      travelDate: row.travelDate.trim(),
      destination: row.destination.trim(),
      idType: row.idType.trim() || undefined,
      idNumber: row.idNumber.trim() || undefined,
      residenceCountry: row.residenceCountry.trim() || undefined,
      idEmittingCountry: row.idEmittingCountry.trim() || undefined,
      invoiceAmountUSD: parseFloat(row.invoiceAmountUSD) || 0,
      exactAmountUSD: row.exactAmountUSD ? parseFloat(row.exactAmountUSD) : undefined,
    };

    setBatches((prev) => {
      const existingIdx = prev.findIndex((b) => b.sudameriaFile === fileNum);
      if (existingIdx >= 0) {
        // Add to existing batch
        const updated = [...prev];
        const batch = { ...updated[existingIdx] };
        batch.invoices = [...batch.invoices, newInvoice];
        // Update exactAmountUSD (batch total) if provided
        if (newInvoice.exactAmountUSD) {
          batch.totalUSD = newInvoice.exactAmountUSD;
        }
        batch.updatedAt = new Date().toISOString().slice(0, 10);
        updated[existingIdx] = batch;
        return updated;
      } else {
        // Create new batch
        const newBatch: PaymentBatch = {
          id: `BATCH-${Date.now()}`,
          sudameriaFile: fileNum,
          travelAgency: "—",
          operator: "EMERGING TRAVEL INC",
          invoices: [newInvoice],
          totalUSD: newInvoice.exactAmountUSD || newInvoice.invoiceAmountUSD,
          status: "creating_invoice_for_sudameria",
          createdAt: new Date().toISOString().slice(0, 10),
          updatedAt: new Date().toISOString().slice(0, 10),
        };
        return [...prev, newBatch];
      }
    });

    toast({ title: "Invoice added", description: `${row.invoiceNumber} → File ${fileNum}` });
    return true;
  };

  const selectedBatch = batches.find((b) => b.id === selectedBatchId) || null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <CircleDollarSign className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight">Sudameria Payments</h1>
                <p className="text-xs text-muted-foreground">RateHawk · Payment Tracker</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="gap-1.5" onClick={() => navigate("/partners")}>
                <Users className="h-3.5 w-3.5" />
                Partners
              </Button>
              <p className="text-xs text-muted-foreground font-mono">
                {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="container max-w-7xl mx-auto px-4 py-6 space-y-6">
        <StatsBar batches={batches} />

        <Tabs defaultValue="pipeline" className="space-y-4">
          <TabsList>
            <TabsTrigger value="pipeline" className="gap-1.5">
              <LayoutGrid className="h-3.5 w-3.5" />
              Pipeline
            </TabsTrigger>
            <TabsTrigger value="batches" className="gap-1.5">
              <List className="h-3.5 w-3.5" />
              Batches
            </TabsTrigger>
            <TabsTrigger value="invoices" className="gap-1.5">
              <FileSpreadsheet className="h-3.5 w-3.5" />
              All Invoices
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pipeline">
            <PipelineView batches={batches} onSelectBatch={setSelectedBatchId} />
          </TabsContent>

          <TabsContent value="batches">
            <BatchesGroupedView batches={batches} onAdvance={advanceStatus} onSelect={setSelectedBatchId} />
          </TabsContent>

          <TabsContent value="invoices">
            <InvoiceTable batches={batches} onAddInvoice={addInvoice} onUpdateBatches={setBatches} />
          </TabsContent>
        </Tabs>

        {selectedBatch && (
          <BatchDetailPanel
            batch={selectedBatch}
            onClose={() => setSelectedBatchId(null)}
            onAdvance={advanceStatus}
            onRegress={regressStatus}
          />
        )}
      </main>
    </div>
  );
};

// Batches grouped by reconciliation totals
function BatchesGroupedView({ batches, onAdvance, onSelect }: { batches: PaymentBatch[]; onAdvance: (id: string) => void; onSelect: (id: string) => void }) {
  // Group by reconciliationGroup
  const groups = new Map<string, PaymentBatch[]>();
  const ungrouped: PaymentBatch[] = [];
  for (const b of batches) {
    if (b.reconciliationGroup) {
      if (!groups.has(b.reconciliationGroup)) groups.set(b.reconciliationGroup, []);
      groups.get(b.reconciliationGroup)!.push(b);
    } else {
      ungrouped.push(b);
    }
  }

  return (
    <div className="space-y-6">
      {[...groups.entries()].map(([groupKey, groupBatches]) => {
        const groupTotal = groupBatches.reduce((s, b) => s + b.totalUSD, 0);
        return (
          <div key={groupKey} className="border rounded-lg bg-muted/20 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <CircleDollarSign className="h-4 w-4 text-primary" />
                Reconciliation Group — ${Number(groupKey).toLocaleString()} USD
              </h3>
              <span className="text-xs text-muted-foreground font-mono">
                {groupBatches.length} batch(es) · Total: ${groupTotal.toLocaleString()}
              </span>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {groupBatches
                .sort((a, b) => a.sudameriaFile.localeCompare(b.sudameriaFile))
                .map((batch) => (
                  <BatchCard key={batch.id} batch={batch} onAdvance={onAdvance} onSelect={onSelect} />
                ))}
            </div>
          </div>
        );
      })}
      {ungrouped.length > 0 && (
        <div className="grid md:grid-cols-2 gap-4">
          {ungrouped
            .sort((a, b) => STATUSES.findIndex((s) => s.key === a.status) - STATUSES.findIndex((s) => s.key === b.status))
            .map((batch) => (
              <BatchCard key={batch.id} batch={batch} onAdvance={onAdvance} onSelect={onSelect} />
            ))}
        </div>
      )}
    </div>
  );
}

// Full invoice table matching Excel layout
function InvoiceTable({
  batches,
  onAddInvoice,
  onUpdateBatches,
}: {
  batches: PaymentBatch[];
  onAddInvoice: (row: typeof EMPTY_INVOICE_ROW) => boolean;
  onUpdateBatches: React.Dispatch<React.SetStateAction<PaymentBatch[]>>;
}) {
  const [showAddRow, setShowAddRow] = useState(false);
  const [newRow, setNewRow] = useState({ ...EMPTY_INVOICE_ROW });
  const [editMode, setEditMode] = useState(false);

  // Group batches by reconciliationGroup, preserving order
  const sortedBatches = [...batches].sort((a, b) => a.sudameriaFile.localeCompare(b.sudameriaFile));
  
  // Build grouped structure: array of { groupKey, batches } in order
  const groupOrder: { groupKey: string | null; batches: PaymentBatch[] }[] = [];
  const seenGroups = new Set<string>();
  for (const batch of sortedBatches) {
    const gk = batch.reconciliationGroup || null;
    if (gk && !seenGroups.has(gk)) {
      seenGroups.add(gk);
      groupOrder.push({ groupKey: gk, batches: sortedBatches.filter((b) => b.reconciliationGroup === gk) });
    } else if (!gk) {
      groupOrder.push({ groupKey: null, batches: [batch] });
    }
  }

  // Flat rows with batch reference
  const rows: { batch: PaymentBatch; invoice: Invoice; invoiceIdx: number }[] = [];
  for (const batch of sortedBatches) {
    batch.invoices.forEach((inv, i) => {
      rows.push({ batch, invoice: inv, invoiceIdx: i });
    });
  }

  // Track which flat row index each group ends at, for inserting TOTAL rows
  const groupTotalRows: Map<number, { groupKey: string; totalExact: number; totalInvoices: number }> = new Map();
  let flatCursor = 0;
  for (const group of groupOrder) {
    const groupInvCount = group.batches.reduce((s, b) => s + b.invoices.length, 0);
    flatCursor += groupInvCount;
    if (group.groupKey) {
      const totalExact = group.batches.reduce((s, b) => s + b.totalUSD, 0);
      const totalInvoices = group.batches.reduce((s, b) => s + b.invoices.reduce((ss, inv) => ss + inv.invoiceAmountUSD, 0), 0);
      groupTotalRows.set(flatCursor - 1, { groupKey: group.groupKey, totalExact, totalInvoices });
    }
  }

  const handleSave = () => {
    const ok = onAddInvoice(newRow);
    if (ok) {
      setNewRow({ ...EMPTY_INVOICE_ROW });
      setShowAddRow(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setNewRow((prev) => ({ ...prev, [field]: value }));
  };

  const updateInvoiceField = (batchId: string, invoiceIdx: number, field: keyof Invoice, value: string) => {
    onUpdateBatches((prev) =>
      prev.map((b) => {
        if (b.id !== batchId) return b;
        const updatedInvoices = b.invoices.map((inv, i) => {
          if (i !== invoiceIdx) return inv;
          if (field === "invoiceAmountUSD" || field === "exactAmountUSD") {
            return { ...inv, [field]: parseFloat(value) || 0 };
          }
          return { ...inv, [field]: value };
        });
        return { ...b, invoices: updatedInvoices, updatedAt: new Date().toISOString().slice(0, 10) };
      })
    );
  };

  const updateBatchField = (batchId: string, field: keyof PaymentBatch, value: string) => {
    onUpdateBatches((prev) =>
      prev.map((b) => {
        if (b.id !== batchId) return b;
        return { ...b, [field]: value, updatedAt: new Date().toISOString().slice(0, 10) };
      })
    );
  };

  const inputCls = "h-7 text-xs px-1.5 font-mono border-muted";
  const editCellCls = "h-7 text-xs px-1 font-mono bg-transparent border border-border/50 rounded focus:border-primary focus:ring-1 focus:ring-primary/30 w-full";

  const columns = [
    "Invoice number", "Operator", "Travel Agency", "Booking Number", "Sudameria file",
    "Services", "Type of ID", "ID Number", "Traveler Surname", "Traveler Name",
    "Travel Date", "Residence Country", "First Dest. Country", "ID Emitting Country",
    "Exact amount, USD", "Amount in invoice, USD", "Total invoices, USD", "Status", "Due date",
  ];

  // Pre-compute which rows are first-in-batch for merged cells
  const batchFirstRowMap = new Map<string, number>();
  const batchInvoiceCountMap = new Map<string, number>();
  for (const batch of sortedBatches) {
    batchInvoiceCountMap.set(batch.id, batch.invoices.length);
  }
  let rowIdx = 0;
  for (const batch of sortedBatches) {
    batchFirstRowMap.set(batch.id, rowIdx);
    rowIdx += batch.invoices.length;
  }

  return (
    <div className="bg-card border rounded-lg overflow-x-auto">
      <div className="flex items-center justify-between px-3 py-2 border-b bg-muted/30">
        <span className="text-xs font-medium text-muted-foreground">
          {rows.length} invoices across {batches.length} batches
          {editMode && <span className="ml-2 text-primary font-semibold">· Editing</span>}
        </span>
        <div className="flex items-center gap-2">
          <Button
            variant={editMode ? "default" : "outline"}
            size="sm"
            className="h-7 text-xs gap-1"
            onClick={() => { setEditMode(!editMode); if (editMode) setShowAddRow(false); }}
          >
            {editMode ? <Lock className="h-3 w-3" /> : <Pencil className="h-3 w-3" />}
            {editMode ? "Lock (View Mode)" : "Edit Mode"}
          </Button>
          {editMode && (
            <Button
              variant={showAddRow ? "ghost" : "outline"}
              size="sm"
              className="h-7 text-xs gap-1"
              onClick={() => setShowAddRow(!showAddRow)}
            >
              {showAddRow ? <X className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
              {showAddRow ? "Cancel" : "Add Invoice"}
            </Button>
          )}
        </div>
      </div>
      <table className="w-full text-sm" style={{ minWidth: "2000px" }}>
        <thead>
          <tr className="border-b bg-muted/50">
            {columns.map((col) => (
              <th key={col} className={`py-2.5 px-2 font-medium text-muted-foreground text-xs whitespace-nowrap ${col.includes("USD") ? "text-right" : "text-left"}`}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {showAddRow && (
            <tr className="border-b bg-primary/5">
              <td className="py-1.5 px-1"><Input className={inputCls} placeholder="290194-..." value={newRow.invoiceNumber} onChange={(e) => updateField("invoiceNumber", e.target.value)} /></td>
              <td className="py-1.5 px-1"><Input className={inputCls} placeholder="Operator" value={newRow.operator} onChange={(e) => updateField("operator", e.target.value)} /></td>
              <td className="py-1.5 px-1"><Input className={inputCls} placeholder="Agency" value={newRow.travelAgency} onChange={(e) => updateField("travelAgency", e.target.value)} /></td>
              <td className="py-1.5 px-1"><Input className={inputCls} placeholder="Booking #" value={newRow.bookingNumber} onChange={(e) => updateField("bookingNumber", e.target.value)} /></td>
              <td className="py-1.5 px-1"><Input className={inputCls} placeholder="File #" value={newRow.sudameriaFile} onChange={(e) => updateField("sudameriaFile", e.target.value)} /></td>
              <td className="py-1.5 px-1"><Input className={inputCls} placeholder="Service" value={newRow.service} onChange={(e) => updateField("service", e.target.value)} /></td>
              <td className="py-1.5 px-1"><Input className={`${inputCls} w-12`} placeholder="1" value={newRow.idType} onChange={(e) => updateField("idType", e.target.value)} /></td>
              <td className="py-1.5 px-1"><Input className={inputCls} placeholder="ID #" value={newRow.idNumber} onChange={(e) => updateField("idNumber", e.target.value)} /></td>
              <td className="py-1.5 px-1"><Input className={inputCls} placeholder="Surname" value={newRow.travelerSurname} onChange={(e) => updateField("travelerSurname", e.target.value)} /></td>
              <td className="py-1.5 px-1"><Input className={inputCls} placeholder="Name" value={newRow.travelerName} onChange={(e) => updateField("travelerName", e.target.value)} /></td>
              <td className="py-1.5 px-1"><Input className={inputCls} placeholder="DD/MM/YYYY" value={newRow.travelDate} onChange={(e) => updateField("travelDate", e.target.value)} /></td>
              <td className="py-1.5 px-1"><Input className={`${inputCls} w-12`} placeholder="CC" value={newRow.residenceCountry} onChange={(e) => updateField("residenceCountry", e.target.value)} /></td>
              <td className="py-1.5 px-1"><Input className={`${inputCls} w-12`} placeholder="CC" value={newRow.destination} onChange={(e) => updateField("destination", e.target.value)} /></td>
              <td className="py-1.5 px-1"><Input className={`${inputCls} w-12`} placeholder="CC" value={newRow.idEmittingCountry} onChange={(e) => updateField("idEmittingCountry", e.target.value)} /></td>
              <td className="py-1.5 px-1"><Input className={`${inputCls} text-right`} type="number" placeholder="Exact" value={newRow.exactAmountUSD} onChange={(e) => updateField("exactAmountUSD", e.target.value)} /></td>
              <td className="py-1.5 px-1"><Input className={`${inputCls} text-right`} type="number" placeholder="0" value={newRow.invoiceAmountUSD} onChange={(e) => updateField("invoiceAmountUSD", e.target.value)} /></td>
              <td className="py-1.5 px-1"></td>
              <td className="py-1.5 px-1"></td>
              <td className="py-1.5 px-1">
                <Button size="sm" className="h-7 text-xs gap-1" onClick={handleSave}>
                  <Check className="h-3 w-3" /> Save
                </Button>
              </td>
            </tr>
          )}
          {rows.map(({ batch, invoice: inv, invoiceIdx }, flatIdx) => {
            const statusLabel = STATUSES.find((s) => s.key === batch.status)?.label;
            const isFirstInBatch = invoiceIdx === 0;
            const batchInvCount = batchInvoiceCountMap.get(batch.id) || 1;
            const invoiceTotal = batch.invoices.reduce((s, inv) => s + inv.invoiceAmountUSD, 0);
            const Cell = ({ value, field, isInvoiceField = true, batchField, className = "" }: { value: string; field?: keyof Invoice; isInvoiceField?: boolean; batchField?: keyof PaymentBatch; className?: string }) => {
              if (editMode) {
                return (
                  <input
                    className={`${editCellCls} ${className}`}
                    value={value}
                    onChange={(e) => {
                      if (isInvoiceField && field) updateInvoiceField(batch.id, invoiceIdx, field, e.target.value);
                      else if (batchField) updateBatchField(batch.id, batchField, e.target.value);
                    }}
                  />
                );
              }
              return <span className={`px-1 text-xs ${className}`}>{value}</span>;
            };

            const totalRowData = groupTotalRows.get(flatIdx);

            return (
              <React.Fragment key={`${batch.id}-${invoiceIdx}`}>
                <tr className="border-b hover:bg-muted/30">
                  <td className="py-1.5 px-1"><Cell value={inv.invoiceNumber} field="invoiceNumber" className="font-mono" /></td>
                  <td className="py-1.5 px-1"><Cell value={batch.operator} isInvoiceField={false} batchField="operator" /></td>
                  <td className="py-1.5 px-1"><Cell value={batch.travelAgency} isInvoiceField={false} batchField="travelAgency" /></td>
                  <td className="py-1.5 px-1"><Cell value={inv.bookingNumber} field="bookingNumber" className="font-mono" /></td>
                  <td className="py-1.5 px-1"><Cell value={inv.sudameriaFile} field="sudameriaFile" className="font-mono" /></td>
                  <td className="py-1.5 px-1"><Cell value={inv.service} field="service" /></td>
                  <td className="py-1.5 px-1"><Cell value={inv.idType || ""} field="idType" className="w-12" /></td>
                  <td className="py-1.5 px-1"><Cell value={inv.idNumber || ""} field="idNumber" className="font-mono" /></td>
                  <td className="py-1.5 px-1"><Cell value={inv.travelerSurname} field="travelerSurname" /></td>
                  <td className="py-1.5 px-1"><Cell value={inv.travelerName} field="travelerName" /></td>
                  <td className="py-1.5 px-1"><Cell value={inv.travelDate} field="travelDate" /></td>
                  <td className="py-1.5 px-1"><Cell value={inv.residenceCountry || ""} field="residenceCountry" className="w-12" /></td>
                  <td className="py-1.5 px-1"><Cell value={inv.destination} field="destination" className="w-12" /></td>
                  <td className="py-1.5 px-1"><Cell value={inv.idEmittingCountry || ""} field="idEmittingCountry" className="w-12" /></td>
                  {isFirstInBatch ? (
                    <td className="py-1.5 px-1 text-right bg-muted/20" rowSpan={batchInvCount}>
                      {editMode ? (
                        <input className={`${editCellCls} text-right`} type="number" value={batch.totalUSD ?? ""} onChange={(e) => updateBatchField(batch.id, "totalUSD", e.target.value)} />
                      ) : (
                        <span className="px-1 font-mono text-xs font-semibold">{batch.totalUSD ? `$${batch.totalUSD.toLocaleString()}` : ""}</span>
                      )}
                    </td>
                  ) : null}
                  <td className="py-1.5 px-1 text-right">
                    {editMode ? (
                      <input className={`${editCellCls} text-right`} type="number" value={inv.invoiceAmountUSD} onChange={(e) => updateInvoiceField(batch.id, invoiceIdx, "invoiceAmountUSD", e.target.value)} />
                    ) : (
                      <span className="px-1 font-mono text-xs">${inv.invoiceAmountUSD.toLocaleString()}</span>
                    )}
                  </td>
                  {isFirstInBatch ? (
                    <td className="py-1.5 px-1 text-right bg-muted/20" rowSpan={batchInvCount}>
                      <span className="px-1 font-mono text-xs font-semibold">${invoiceTotal.toLocaleString()}</span>
                    </td>
                  ) : null}
                  <td className="py-2 px-2 text-xs text-muted-foreground whitespace-nowrap">{statusLabel}</td>
                  <td className="py-1.5 px-1">
                    {editMode ? (
                      <input className={editCellCls} value={batch.dueDate || ""} onChange={(e) => updateBatchField(batch.id, "dueDate", e.target.value)} />
                    ) : (
                      <span className="px-1 text-xs font-mono">{batch.dueDate || ""}</span>
                    )}
                  </td>
                </tr>
                {totalRowData && (
                  <tr className="border-b-2 border-primary/30 bg-primary/5">
                    <td colSpan={14} className="py-2 px-2 text-xs font-bold text-foreground text-right">
                      TOTAL
                    </td>
                    <td className="py-2 px-1 text-right">
                      <span className="px-1 font-mono text-xs font-bold text-primary">${totalRowData.totalExact.toLocaleString()}</span>
                    </td>
                    <td className="py-2 px-1"></td>
                    <td className="py-2 px-1 text-right">
                      <span className="px-1 font-mono text-xs font-bold text-primary">${totalRowData.totalInvoices.toLocaleString()}</span>
                    </td>
                    <td colSpan={2}></td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Index;
