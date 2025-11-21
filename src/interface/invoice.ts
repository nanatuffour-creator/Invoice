export interface Invoice {
  id?: number;
  // Bill From (Sender Address)
  billFrom?: {
    street: string;
    city: string;
    postCode: string;
    country: string;
  };
  // Bill To (Client Address & Info)
  clientName?: string;
  clientEmail?: string;
  billTo?: {
    street: string;
    city: string;
    postCode: string;
    country: string;
  };
  invoiceDate?: string;
  paymentTerms?: string;
  projectDescription?: string;
  items: {
    itemName: string;
    quantity: number;
    price: number;
  }[];
  total?: number;
  status?: 'Paid' | 'Pending' | 'Draft';
}
