import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { Invoice } from '../../interface/invoice';
import { HttpClient } from '@angular/common/http';
import { InvoiceListService } from '../../services/InvoiceList/invoice-list';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-new-invoice',
  imports: [FormsModule, CommonModule],
  templateUrl: './new-invoice.html',
  styleUrl: './new-invoice.css',
})
export class NewInvoice implements OnInit {
  createNewInvoice: Invoice;
  http = inject(HttpClient);
  router = inject(Router);
  invoiceService = inject(InvoiceListService);
  url = environment.baseUrl;

  constructor() {
    
    this.createNewInvoice = {
      id: 1,
      billFrom: {
        street: '',
        city: '',
        postCode: '',
        country: '',
      },
      billTo: {
        street: '',
        city: '',
        postCode: '',
        country: '',
      },
      clientName: '',
      clientEmail: '',
      invoiceDate: '',
      paymentTerms: 'Net 30 Days',
      projectDescription: '',
      items: [
        {
          itemName: '',
          quantity: 1,
          price: 0,
        },
      ],
      total: 0,
      status: 'Draft',
    };
  }

  ngOnInit() {
    this.generateNextInvoiceId();
  }

  generateNextInvoiceId() {
    this.invoiceService.getInvoices().subscribe({
      next: (invoices) => {
        const nextId = invoices.length > 0 ? Math.max(...invoices.map(i => i.id || 0)) + 1 : 1;
        this.createNewInvoice.id = nextId;
      },
      error: (err) => {
        console.error('Error fetching invoices:', err);
        
      },
    });
  }

  calculateTotal() {
    this.createNewInvoice.total = this.createNewInvoice.items.reduce((sum, item) => {
      return sum + item.quantity * item.price;
    }, 0);
  }

  addNewItem() {
    this.createNewInvoice.items.push({
      itemName: '',
      quantity: 1,
      price: 0,
    });
  }

  removeItem(index: number) {
    this.createNewInvoice.items.splice(index, 1);
    this.calculateTotal();
  }

  saveDraft() {
    this.createNewInvoice.status = 'Draft';
    this.calculateTotal();
    this.http.post(this.url, this.createNewInvoice).subscribe({
      next: (response) => {
        
        console.log(response);
        this.resetForm();
        this.router.navigate(['/list']);
      },
      error: (err) => {
        alert('Error saving draft: ' + err.message);
        console.error(err);
      },
    });
  }

  addInvoice() {
    this.createNewInvoice.status = 'Pending';
    this.calculateTotal();
    this.http.post(this.url, this.createNewInvoice).subscribe({
      next: (response) => {
        
        console.log(response);
        this.resetForm();
        this.router.navigate(['/list']);
      },
      error: (err) => {
        alert('Error adding invoice: ' + err.message);
        console.error(err);
      },
    });
  }

  discard() {
    if (confirm('Are you sure you want to discard this invoice?')) {
      this.resetForm();
      this.router.navigate(['/list']);
    }
  }

  resetForm() {
    this.createNewInvoice = {
      id: 1,
      billFrom: {
        street: '',
        city: '',
        postCode: '',
        country: '',
      },
      billTo: {
        street: '',
        city: '',
        postCode: '',
        country: '',
      },
      clientName: '',
      clientEmail: '',
      invoiceDate: '',
      paymentTerms: 'Net 30 Days',
      projectDescription: '',
      items: [
        {
          itemName: '',
          quantity: 1,
          price: 0,
        },
      ],
      total: 0,
      status: 'Draft',
    };
    this.generateNextInvoiceId();
  }
}
