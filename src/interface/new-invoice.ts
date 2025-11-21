export interface NewInvoices  {
  id?: string; // Optional – can be generated later

  clientName: string;
  clientEmail: string;
  street: string;
  city: string;
  postCode: string;
  country: string;

  invoiceDate: string; // Could also be Date
  paymentTerms: string;
  projectDescription: string;
  items: InvoiceItem[];
  status?: 'Paid' | 'Pending' | 'Draft';
}

export interface InvoiceItem {
  itemName: string;
  quantity: number;
  price: number;
  total: number;
}
