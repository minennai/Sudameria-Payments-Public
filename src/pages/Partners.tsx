import { useState, useMemo, useEffect } from "react";
import { SAMPLE_BATCHES } from "@/lib/paymentData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Pencil, Check, X, Users, ArrowLeft, Plus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Partner {
  name: string;
  partnerId: string;
  email: string;
  totalUSD: number;
  invoiceCount: number;
}

const PARTNERS_STORAGE_KEY = "sudameria_partners";

function buildPartners(): Partner[] {
  const map = new Map<string, { totalUSD: number; invoiceCount: number }>();
  for (const batch of SAMPLE_BATCHES) {
    const key = batch.travelAgency;
    const existing = map.get(key) || { totalUSD: 0, invoiceCount: 0 };
    existing.totalUSD += batch.totalUSD;
    existing.invoiceCount += batch.invoices.length;
    map.set(key, existing);
  }
  return Array.from(map.entries()).map(([name, data]) => ({
    name,
    partnerId: "",
    email: "",
    ...data,
  }));
}

type EditField = "email" | "partnerId";

const Partners = () => {
  const [partners, setPartners] = useState<Partner[]>(() => {
    const saved = localStorage.getItem(PARTNERS_STORAGE_KEY);
    if (!saved) return buildPartners();
    try {
      const parsed = JSON.parse(saved) as Partner[];
      // Migrate old data missing partnerId
      return parsed.map((p) => ({ partnerId: "", ...p }));
    } catch {
      return buildPartners();
    }
  });
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [editField, setEditField] = useState<EditField>("email");
  const [editValue, setEditValue] = useState("");
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPartnerId, setNewPartnerId] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const navigate = useNavigate();

  const startEdit = (idx: number, field: EditField) => {
    setEditingIdx(idx);
    setEditField(field);
    setEditValue(partners[idx][field]);
  };

  const saveEdit = () => {
    if (editingIdx === null) return;
    setPartners((prev) =>
      prev.map((p, i) => (i === editingIdx ? { ...p, [editField]: editValue.trim() } : p))
    );
    setEditingIdx(null);
  };

  const cancelEdit = () => setEditingIdx(null);

  const addPartner = () => {
    if (!newName.trim()) return;
    setPartners((prev) => [
      ...prev,
      { name: newName.trim(), partnerId: newPartnerId.trim(), email: newEmail.trim(), totalUSD: 0, invoiceCount: 0 },
    ]);
    setNewName("");
    setNewPartnerId("");
    setNewEmail("");
    setAdding(false);
  };

  const deletePartner = (idx: number) => {
    setPartners((prev) => prev.filter((_, i) => i !== idx));
  };

  const totalAmount = useMemo(() => partners.reduce((s, p) => s + p.totalUSD, 0), [partners]);
  const totalInvoices = useMemo(() => partners.reduce((s, p) => s + p.invoiceCount, 0), [partners]);

  useEffect(() => {
    localStorage.setItem(PARTNERS_STORAGE_KEY, JSON.stringify(partners));
  }, [partners]);

  const renderEditableCell = (idx: number, field: EditField, value: string, placeholder: string) => {
    if (editingIdx === idx && editField === field) {
      return (
        <div className="flex items-center gap-2">
          <Input
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            placeholder={placeholder}
            className="h-8 text-sm"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit();
              if (e.key === "Escape") cancelEdit();
            }}
          />
          <Button size="icon" variant="ghost" className="h-7 w-7 text-accent" onClick={saveEdit}>
            <Check className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={cancelEdit}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      );
    }
    return (
      <div className="flex items-center gap-1 group">
        <span className={value ? "text-foreground" : "text-muted-foreground italic"}>
          {value || `No ${field === "partnerId" ? "ID" : "email"} set`}
        </span>
        <Button
          size="icon"
          variant="ghost"
          className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => startEdit(idx, field)}
        >
          <Pencil className="h-3 w-3" />
        </Button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card px-4 py-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3">
              <Users className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-semibold text-foreground">Partner Database</h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setAdding(true)}>
              <Plus className="h-3.5 w-3.5" />
              Add Partner
            </Button>
            <span className="text-sm text-muted-foreground">
              {partners.length} partners · {totalInvoices} invoices · ${totalAmount.toLocaleString()} USD
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium text-muted-foreground">
              Partners currently paying via Sudameria
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[250px]">Partner Name</TableHead>
                  <TableHead className="w-[140px]">Partner ID</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead className="text-right w-[130px]">Total USD</TableHead>
                  <TableHead className="text-right w-[100px]">Invoices</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {partners.map((partner, idx) => (
                  <TableRow key={partner.name} className="group">
                    <TableCell className="font-medium">{partner.name}</TableCell>
                    <TableCell>{renderEditableCell(idx, "partnerId", partner.partnerId, "e.g. P-001")}</TableCell>
                    <TableCell>{renderEditableCell(idx, "email", partner.email, "partner@email.com")}</TableCell>
                    <TableCell className="text-right font-mono text-sm">
                      ${partner.totalUSD.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm">
                      {partner.invoiceCount}
                    </TableCell>
                    <TableCell>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-7 w-7 text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => deletePartner(idx)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {adding && (
                  <TableRow>
                    <TableCell>
                      <Input
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="Partner name"
                        className="h-8 text-sm"
                        autoFocus
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={newPartnerId}
                        onChange={(e) => setNewPartnerId(e.target.value)}
                        placeholder="e.g. P-001"
                        className="h-8 text-sm"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={newEmail}
                        onChange={(e) => setNewEmail(e.target.value)}
                        placeholder="email@example.com"
                        className="h-8 text-sm"
                        onKeyDown={(e) => {
                          if (e.key === "Enter") addPartner();
                          if (e.key === "Escape") setAdding(false);
                        }}
                      />
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm text-muted-foreground">$0</TableCell>
                    <TableCell>
                      <div className="flex gap-1 justify-end">
                        <Button size="icon" variant="ghost" className="h-7 w-7 text-accent" onClick={addPartner}>
                          <Check className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={() => setAdding(false)}>
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Partners;
