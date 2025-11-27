import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Invoice } from '../../interface/invoice';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-invoice-details',
  imports: [CommonModule, DatePipe, DecimalPipe],
  templateUrl: './invoice-details.html',
  styleUrl: './invoice-details.css',
})
export class InvoiceDetails implements OnInit {
  invoice!: Invoice;
  http = inject(HttpClient);
  route = inject(ActivatedRoute);
  router = inject(Router);
  url = environment.baseUrl;

  ngOnInit() {
    this.route.params.subscribe((params) => {
      const invoiceId = +params['id']; // Convert to number
      if (invoiceId) {
        this.getInvoiceDetails(invoiceId);
      }
    });
  }

  getInvoiceDetails(id: number) {
    const apiUrl = `${this.url}/${id}`;
    this.http.get<Invoice>(apiUrl).subscribe({
      next: (data) => {
        this.invoice = data;
      },
      error: (err) => {
        console.error('Error fetching invoice:', err);
        alert('Error loading invoice');
      },
    });
  }

  goBack() {
    this.router.navigate(['/list']);
  }

  deleteInvoice() {
    if (confirm('Are you sure you want to delete this invoice?')) {
      this.http.delete(`${this.url}/${this.invoice.id}`).subscribe({
        next: () => {
          alert('Invoice deleted successfully');
          this.router.navigate(['/list']);
        },
        error: (err) => {
          console.error('Error deleting invoice:', err);
          alert('Error deleting invoice');
        },
      });
    }
  }

  markAsPaid() {
    this.invoice.status = 'Paid';
    this.http.put(`${this.url}/${this.invoice.id}`, this.invoice).subscribe({
      next: () => {
        alert('Invoice marked as Paid');
        this.getInvoiceDetails(this.invoice.id!);
      },
      error: (err) => {
        console.error('Error updating invoice:', err);
        alert('Error updating invoice');
      },
    });
  }

  editInvoice() {
    this.router.navigate(['/edit', this.invoice.id]);
  }
}
