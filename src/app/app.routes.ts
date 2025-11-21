import { Routes } from '@angular/router';
import { InvoiceList } from '../pages/invoice-list/invoice-list';
import { NewInvoice } from '../pages/new-invoice/new-invoice';
import { InvoiceDetails } from '../pages/invoice-details/invoice-details';
import { EditInvoice } from '../pages/edit-invoice/edit-invoice';

export const routes: Routes = [
  {
    path: 'list',
    component: InvoiceList,
  },
  {
    path: 'new',
    component: NewInvoice,
  },
  {
    path: 'details/:id',
    component: InvoiceDetails,
  },
  {
    path: 'edit/:id',
    component: EditInvoice,
  },
];
