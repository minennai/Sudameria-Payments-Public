export type BatchStatus =
  | "sent_to_accounting"
  | "uploaded_to_1c"
  | "creating_invoice_for_sudameria"
  | "awaiting_payment_from_sud"
  | "payment_received_from_sudameria"
  | "awaiting_invoice_from_sudameria"
  | "invoice_received_from_sudameria"
  | "payment_sent_to_sudameria";

export const STATUSES: { key: BatchStatus; label: string; shortLabel: string; color: string }[] = [
  { key: "sent_to_accounting", label: "Sent to accounting", shortLabel: "Sent acct.", color: "hsl(0, 72%, 51%)" },
  { key: "uploaded_to_1c", label: "Uploaded to 1C", shortLabel: "In 1C", color: "hsl(25, 95%, 53%)" },
  { key: "creating_invoice_for_sudameria", label: "Creating Invoice for Sudameria", shortLabel: "Creating inv.", color: "hsl(45, 93%, 47%)" },
  { key: "awaiting_payment_from_sud", label: "Awaiting payment from Sudameria", shortLabel: "Awaiting pay.", color: "hsl(60, 70%, 44%)" },
  { key: "payment_received_from_sudameria", label: "Payment Received from Sudameria", shortLabel: "Pay. received", color: "hsl(90, 60%, 45%)" },
  { key: "awaiting_invoice_from_sudameria", label: "Awaiting Invoice from Sudameria", shortLabel: "Awaiting inv.", color: "hsl(120, 50%, 45%)" },
  { key: "invoice_received_from_sudameria", label: "Invoice received from Sudameria", shortLabel: "Inv. received", color: "hsl(150, 60%, 40%)" },
  { key: "payment_sent_to_sudameria", label: "Payment sent to Sudameria", shortLabel: "Payment sent", color: "hsl(142, 71%, 35%)" },
];

export interface Invoice {
  invoiceNumber: string;
  bookingNumber: string;
  sudameriaFile: string;
  service: string;
  travelerName: string;
  travelerSurname: string;
  travelDate: string;
  destination: string;
  idType?: string;
  idNumber?: string;
  residenceCountry?: string;
  idEmittingCountry?: string;
  exactAmountUSD?: number;
  invoiceAmountUSD: number;
}

export interface PaymentBatch {
  id: string;
  sudameriaFile: string;
  travelAgency: string;
  operator: string;
  invoices: Invoice[];
  totalUSD: number;
  status: BatchStatus;
  dueDate?: string;
  notes?: string;
  reconciliationGroup?: string;
  createdAt: string;
  updatedAt: string;
}

// --- Real data from tracker spreadsheet ---

const BATCH_622558_INVOICES: Invoice[] = [
  { invoiceNumber: "290194-00381", bookingNumber: "538526110", sudameriaFile: "622558", service: "NH COLLECTION DUBAI THE PALM", idType: "1", idNumber: "7882138", travelerSurname: "CELESTINO", travelerName: "JOSE MARIA", travelDate: "19/01/2026", residenceCountry: "AR", destination: "AE", idEmittingCountry: "AR", exactAmountUSD: 4453, invoiceAmountUSD: 2612 },
  { invoiceNumber: "290194-00445", bookingNumber: "437515517", sudameriaFile: "622558", service: "KRYSTAL GRAND CANCUN", idType: "1", idNumber: "24898201", travelerSurname: "ALARCON", travelerName: "MARISELA ELISABET", travelDate: "28/01/2026", residenceCountry: "AR", destination: "MX", idEmittingCountry: "AR", invoiceAmountUSD: 1841 },
];

const BATCH_623289_INVOICES: Invoice[] = [
  { invoiceNumber: "290194-00291", bookingNumber: "701161276", sudameriaFile: "623289", service: "HARD ROCK HOTEL CANCUN", idType: "1", idNumber: "27889975", travelerSurname: "CHIALVO", travelerName: "GERARDO JOSE", travelDate: "20/01/2026", residenceCountry: "AR", destination: "MX", idEmittingCountry: "AR", exactAmountUSD: 5016, invoiceAmountUSD: 2043 },
  { invoiceNumber: "290194-00311", bookingNumber: "165308309", sudameriaFile: "623289", service: "PARADISO PERO PRAIA HOTEL", idType: "1", idNumber: "12360103", travelerSurname: "BELTRAN", travelerName: "LAURA ROSALIA", travelDate: "22/01/2026", residenceCountry: "AR", destination: "BR", idEmittingCountry: "AR", invoiceAmountUSD: 2821 },
  { invoiceNumber: "290194-00379", bookingNumber: "232350485", sudameriaFile: "623289", service: "TINIDEE TRENDY BANGKOK KHAOSAN", idType: "1", idNumber: "14765502", travelerSurname: "TIZZIANI", travelerName: "TERESA HAYDEE", travelDate: "18/01/2026", residenceCountry: "AR", destination: "TH", idEmittingCountry: "AR", invoiceAmountUSD: 76 },
  { invoiceNumber: "290194-00386", bookingNumber: "251126670", sudameriaFile: "623289", service: "TINIDEE TRENDY BANGKOK KHAOSAN", idType: "1", idNumber: "14479174", travelerSurname: "MARGARIT", travelerName: "JOSE LUIS", travelDate: "18/01/2026", residenceCountry: "AR", destination: "TH", idEmittingCountry: "AR", invoiceAmountUSD: 76 },
];

const BATCH_625342_INVOICES: Invoice[] = [
  { invoiceNumber: "290194-00388", bookingNumber: "284148746", sudameriaFile: "625342", service: "HOLIDAY INN EXPRESS PHUKET PATONG BEACH CENTRAL", idType: "1", idNumber: "14479174", travelerSurname: "MARGARIT", travelerName: "JOSE LUIS", travelDate: "17/01/2026", residenceCountry: "AR", destination: "TH", idEmittingCountry: "AR", exactAmountUSD: 4519, invoiceAmountUSD: 165 },
  { invoiceNumber: "290194-00389", bookingNumber: "201206103", sudameriaFile: "625342", service: "NH COLLECTION DUBAI THE PALM", idType: "1", idNumber: "14479174", travelerSurname: "MARGARIT", travelerName: "JOSE LUIS", travelDate: "19/01/2026", residenceCountry: "AR", destination: "AE", idEmittingCountry: "AR", invoiceAmountUSD: 667 },
  { invoiceNumber: "290194-00393", bookingNumber: "237491744", sudameriaFile: "625342", service: "HOLIDAY INN EXPRESS PHUKET PATONG BEACH CENTRAL", idType: "1", idNumber: "32908834", travelerSurname: "BUYATTI", travelerName: "MAURO ALBERTO", travelDate: "17/01/2026", residenceCountry: "AR", destination: "TH", idEmittingCountry: "AR", invoiceAmountUSD: 163 },
  { invoiceNumber: "290194-00402", bookingNumber: "885956485", sudameriaFile: "625342", service: "DON MUEGANG INTERNATIONAL AIRPORT", idType: "1", idNumber: "32908834", travelerSurname: "BUYATTI", travelerName: "MAURO ALBERTO", travelDate: "18/01/2026", residenceCountry: "AR", destination: "TH", idEmittingCountry: "AR", invoiceAmountUSD: 192 },
  { invoiceNumber: "290194-00403", bookingNumber: "654167939", sudameriaFile: "625342", service: "TRANSFER SERVICE", idType: "1", idNumber: "32908834", travelerSurname: "BUYATTI", travelerName: "MAURO ALBERTO", travelDate: "19/01/2026", residenceCountry: "AR", destination: "TH", idEmittingCountry: "AR", invoiceAmountUSD: 168 },
  { invoiceNumber: "290194-00404", bookingNumber: "147542390", sudameriaFile: "625342", service: "TRANSFER SERVICE", idType: "1", idNumber: "32908834", travelerSurname: "BUYATTI", travelerName: "MAURO ALBERTO", travelDate: "19/01/2026", residenceCountry: "AR", destination: "AE", idEmittingCountry: "AR", invoiceAmountUSD: 133 },
  { invoiceNumber: "290194-00405", bookingNumber: "31648117", sudameriaFile: "625342", service: "TRANSFER SERVICE", idType: "1", idNumber: "32908834", travelerSurname: "BUYATTI", travelerName: "MAURO ALBERTO", travelDate: "22/01/2026", residenceCountry: "AR", destination: "AE", idEmittingCountry: "AR", invoiceAmountUSD: 199 },
  { invoiceNumber: "290194-00480", bookingNumber: "261314734", sudameriaFile: "625342", service: "TRANSFER SERVICE", idType: "1", idNumber: "40703062", travelerSurname: "BRAIDA", travelerName: "SELENE", travelDate: "21/01/2026", residenceCountry: "AR", destination: "BR", idEmittingCountry: "AR", invoiceAmountUSD: 104 },
  { invoiceNumber: "290194-00518", bookingNumber: "732514494", sudameriaFile: "625342", service: "TRANSFER SERVICE", idType: "1", idNumber: "20192564", travelerSurname: "VIEYRA", travelerName: "CLAUDIA MARCELA", travelDate: "17/01/2026", residenceCountry: "AR", destination: "DO", idEmittingCountry: "AR", invoiceAmountUSD: 132 },
  { invoiceNumber: "290194-00519", bookingNumber: "457677491", sudameriaFile: "625342", service: "TRANSFER SERVICE", idType: "1", idNumber: "20192564", travelerSurname: "VIEYRA", travelerName: "CLAUDIA MARCELA", travelDate: "21/01/2026", residenceCountry: "AR", destination: "DO", idEmittingCountry: "AR", invoiceAmountUSD: 11 },
  { invoiceNumber: "290194-00527", bookingNumber: "754356067", sudameriaFile: "625342", service: "OCCIDENTAL CARIBE", idType: "1", idNumber: "13644025", travelerSurname: "INGARAMO", travelerName: "JUAN JOSE", travelDate: "30/01/2026", residenceCountry: "AR", destination: "DO", idEmittingCountry: "AR", invoiceAmountUSD: 2023 },
  { invoiceNumber: "290194-00544", bookingNumber: "40146436", sudameriaFile: "625342", service: "TRANSFER SERVICE", idType: "1", idNumber: "26716848", travelerSurname: "MARTINEZ", travelerName: "LEONARDO", travelDate: "28/01/2026", residenceCountry: "AR", destination: "MX", idEmittingCountry: "AR", invoiceAmountUSD: 24 },
  { invoiceNumber: "290194-00547", bookingNumber: "752058335", sudameriaFile: "625342", service: "TRANSFER SERVICE", idType: "1", idNumber: "32908834", travelerSurname: "BUYATTI", travelerName: "MAURO ALBERTO", travelDate: "18/01/2026", residenceCountry: "AR", destination: "TH", idEmittingCountry: "AR", invoiceAmountUSD: 190 },
  { invoiceNumber: "290194-00555", bookingNumber: "186174499", sudameriaFile: "625342", service: "TRANSFER SERVICE", idType: "1", idNumber: "13644025", travelerSurname: "INGARAMO", travelerName: "JUAN JOSE", travelDate: "27/01/2026", residenceCountry: "AR", destination: "DO", idEmittingCountry: "AR", invoiceAmountUSD: 54 },
  { invoiceNumber: "290194-00556", bookingNumber: "722597407", sudameriaFile: "625342", service: "TRANSFER SERVICE", idType: "1", idNumber: "13644025", travelerSurname: "INGARAMO", travelerName: "JUAN JOSE", travelDate: "30/01/2026", residenceCountry: "AR", destination: "DO", idEmittingCountry: "AR", invoiceAmountUSD: 82 },
  { invoiceNumber: "290194-00613", bookingNumber: "805069977", sudameriaFile: "625342", service: "TRANSFER SERVICE", idType: "1", idNumber: "12360103", travelerSurname: "BELTRAN", travelerName: "LAURA ROSALIA", travelDate: "29/01/2026", residenceCountry: "AR", destination: "BR", idEmittingCountry: "AR", invoiceAmountUSD: 212 },
];

const BATCH_633073_INVOICES: Invoice[] = [
  { invoiceNumber: "290194-00259", bookingNumber: "870210777", sudameriaFile: "633073", service: "TRASLADOS", idType: "1", idNumber: "26193409", travelerSurname: "RAFFIN", travelerName: "JOVITA IRENE", travelDate: "01/02/2026", residenceCountry: "AR", destination: "PA", idEmittingCountry: "AR", exactAmountUSD: 6396, invoiceAmountUSD: 30 },
  { invoiceNumber: "290194-00260", bookingNumber: "754316504", sudameriaFile: "633073", service: "TRASLADOS", idType: "1", idNumber: "26193409", travelerSurname: "RAFFIN", travelerName: "JOVITA IRENE", travelDate: "03/02/2026", residenceCountry: "AR", destination: "PA", idEmittingCountry: "AR", invoiceAmountUSD: 26 },
  { invoiceNumber: "290194-00382", bookingNumber: "293416020", sudameriaFile: "633073", service: "HOTEL BOUTIQUE LA PUERTA AZUL BEACHFRONT", idType: "1", idNumber: "34541375", travelerSurname: "FRANCO", travelerName: "VERONICA", travelDate: "08/02/2026", residenceCountry: "AR", destination: "MX", idEmittingCountry: "AR", invoiceAmountUSD: 1664 },
  { invoiceNumber: "290194-00414", bookingNumber: "435660661", sudameriaFile: "633073", service: "VILLAGE PORTO GALINHAS", idType: "1", idNumber: "26844695", travelerSurname: "CANIZA", travelerName: "JUAN IGNACIO", travelDate: "12/02/2026", residenceCountry: "AR", destination: "BR", idEmittingCountry: "AR", invoiceAmountUSD: 1690 },
  { invoiceNumber: "290194-00537", bookingNumber: "844169521", sudameriaFile: "633073", service: "BAHIA PRINCIPE FANTASIA PUNTA CANA", idType: "1", idNumber: "30156641", travelerSurname: "BORDA", travelerName: "ARIEL ALEJANDRO", travelDate: "15/02/2026", residenceCountry: "AR", destination: "DO", idEmittingCountry: "AR", invoiceAmountUSD: 2986 },
];

const BATCH_634550_INVOICES: Invoice[] = [
  { invoiceNumber: "290194-00505", bookingNumber: "998327159", sudameriaFile: "634550", service: "TRASLADOS", idType: "1", idNumber: "31678450", travelerSurname: "ABRAHAM", travelerName: "DAVID ANGEL", travelDate: "02/02/2026", residenceCountry: "AR", destination: "US", idEmittingCountry: "AR", exactAmountUSD: 4265, invoiceAmountUSD: 220 },
  { invoiceNumber: "290194-00506", bookingNumber: "882432886", sudameriaFile: "634550", service: "TRASLADOS", idType: "1", idNumber: "31678450", travelerSurname: "ABRAHAM", travelerName: "DAVID ANGEL", travelDate: "10/02/2026", residenceCountry: "AR", destination: "US", idEmittingCountry: "AR", invoiceAmountUSD: 220 },
  { invoiceNumber: "290194-00522", bookingNumber: "165237537", sudameriaFile: "634550", service: "TRASLADOS", idType: "1", idNumber: "32153225", travelerSurname: "SCAREL", travelerName: "ANTONELA MARIA", travelDate: "15/02/2026", residenceCountry: "AR", destination: "DO", idEmittingCountry: "AR", invoiceAmountUSD: 25 },
  { invoiceNumber: "290194-00415", bookingNumber: "857043326", sudameriaFile: "634550", service: "TRASLADOS", idType: "1", idNumber: "26844695", travelerSurname: "CANIZA", travelerName: "JUAN IGNACIO", travelDate: "12/02/2026", residenceCountry: "AR", destination: "BR", idEmittingCountry: "AR", invoiceAmountUSD: 51 },
  { invoiceNumber: "290194-00545", bookingNumber: "924252163", sudameriaFile: "634550", service: "TRASLADOS", idType: "1", idNumber: "26716848", travelerSurname: "MARTINEZ", travelerName: "LEONARDO", travelDate: "24/02/2026", residenceCountry: "AR", destination: "MX", idEmittingCountry: "AR", invoiceAmountUSD: 24 },
  { invoiceNumber: "290194-00504", bookingNumber: "867857019", sudameriaFile: "634550", service: "THE BEVERLY HILTON", idType: "1", idNumber: "31678450", travelerSurname: "ABRAHAM", travelerName: "DAVID ANGEL", travelDate: "02/02/2026", residenceCountry: "AR", destination: "US", idEmittingCountry: "AR", invoiceAmountUSD: 3519 },
  { invoiceNumber: "290194-00558", bookingNumber: "172923401", sudameriaFile: "634550", service: "TRASLADOS", idType: "1", idNumber: "13644025", travelerSurname: "INGARAMO", travelerName: "JUAN JOSE", travelDate: "08/02/2026", residenceCountry: "AR", destination: "DO", idEmittingCountry: "AR", invoiceAmountUSD: 10 },
  { invoiceNumber: "290194-00581", bookingNumber: "703499291", sudameriaFile: "634550", service: "TRASLADOS", idType: "1", idNumber: "38450195", travelerSurname: "SPONTON", travelerName: "LARA CENI", travelDate: "04/02/2026", residenceCountry: "AR", destination: "BR", idEmittingCountry: "AR", invoiceAmountUSD: 109 },
  { invoiceNumber: "290194-00624", bookingNumber: "147117116", sudameriaFile: "634550", service: "TRASLADOS", idType: "1", idNumber: "20218080", travelerSurname: "CREMONA", travelerName: "ANA MARIA DE LOS ANGELES", travelDate: "14/02/2026", residenceCountry: "AR", destination: "US", idEmittingCountry: "AR", invoiceAmountUSD: 42 },
  { invoiceNumber: "290194-00625", bookingNumber: "176914475", sudameriaFile: "634550", service: "TRASLADOS", idType: "1", idNumber: "25006043", travelerSurname: "GUEDEZ", travelerName: "NILDA NATALIA", travelDate: "14/02/2026", residenceCountry: "AR", destination: "US", idEmittingCountry: "AR", invoiceAmountUSD: 45 },
];

export const SAMPLE_BATCHES: PaymentBatch[] = [
  {
    id: "BATCH-001",
    sudameriaFile: "622558",
    travelAgency: "CADIZ VIAJES Y TURISMO",
    operator: "EMERGING TRAVEL INC",
    invoices: BATCH_622558_INVOICES,
    totalUSD: 4453,
    status: "invoice_received_from_sudameria",
    dueDate: "2026-02-09",
    reconciliationGroup: "13988",
    createdAt: "2026-01-20",
    updatedAt: "2026-03-06",
  },
  {
    id: "BATCH-002",
    sudameriaFile: "623289",
    travelAgency: "CADIZ VIAJES Y TURISMO",
    operator: "EMERGING TRAVEL INC",
    invoices: BATCH_623289_INVOICES,
    totalUSD: 5016,
    status: "invoice_received_from_sudameria",
    dueDate: "2026-02-09",
    reconciliationGroup: "13988",
    createdAt: "2026-01-20",
    updatedAt: "2026-03-06",
  },
  {
    id: "BATCH-003",
    sudameriaFile: "625342",
    travelAgency: "CADIZ VIAJES Y TURISMO",
    operator: "EMERGING TRAVEL INC",
    invoices: BATCH_625342_INVOICES,
    totalUSD: 4519,
    status: "invoice_received_from_sudameria",
    dueDate: "2026-02-09",
    reconciliationGroup: "13988",
    createdAt: "2026-01-20",
    updatedAt: "2026-03-06",
  },
  {
    id: "BATCH-004",
    sudameriaFile: "633073",
    travelAgency: "CADIZ VIAJES Y TURISMO",
    operator: "EMERGING TRAVEL INC",
    invoices: BATCH_633073_INVOICES,
    totalUSD: 6396,
    status: "creating_invoice_for_sudameria",
    dueDate: "2026-02-25",
    reconciliationGroup: "10661",
    createdAt: "2026-02-01",
    updatedAt: "2026-03-06",
  },
  {
    id: "BATCH-005",
    sudameriaFile: "634550",
    travelAgency: "CADIZ VIAJES Y TURISMO",
    operator: "EMERGING TRAVEL INC",
    invoices: BATCH_634550_INVOICES,
    totalUSD: 4265,
    status: "creating_invoice_for_sudameria",
    dueDate: "2026-02-27",
    reconciliationGroup: "10661",
    createdAt: "2026-02-02",
    updatedAt: "2026-03-06",
  },
];

/** Returns days until 1C allocation deadline. Negative = overdue. null = no due date. */
export function daysUntilDue(dueDate?: string): number | null {
  if (!dueDate) return null;
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  due.setHours(0, 0, 0, 0);
  return Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

/** A batch is overdue if it hasn't reached 'uploaded_to_1c' before its due date */
export function isBatchOverdue(batch: PaymentBatch): boolean {
  const days = daysUntilDue(batch.dueDate);
  if (days === null) return false;
  // Only overdue if not yet uploaded to 1C (or beyond)
  const idx = statusIndex(batch.status);
  const uploadedIdx = STATUSES.findIndex((s) => s.key === "uploaded_to_1c");
  return days < 0 && idx < uploadedIdx;
}

/** Status index for sorting/progress */
export function statusIndex(status: BatchStatus): number {
  return STATUSES.findIndex((s) => s.key === status);
}
