import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Invoice } from '../../interface/invoice';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-edit-invoice',
  imports: [FormsModule, CommonModule],
  templateUrl: './edit-invoice.html',
  styleUrl: './edit-invoice.css',
})
export class EditInvoice implements OnInit {
  invoice!: Invoice;
  http = inject(HttpClient);
  route = inject(ActivatedRoute);
  router = inject(Router);
  url = environment.baseUrl;

  ngOnInit() {
    this.route.params.subscribe((params) => {
      const invoiceId = +params['id']; // Convert to number
      if (invoiceId) {
        this.loadInvoiceById(invoiceId);
      }
    });
  }

  loadInvoiceById(id: number) {
    const apiUrl = `${this.url}/${id}`;
    console.log('Loading invoice from:', apiUrl);
    this.http.get<Invoice>(apiUrl).subscribe({
      next: (data) => {
        console.log('Invoice loaded for editing:', data);
        this.invoice = data;
      },
      error: (err) => {
        console.error('Error loading invoice:', err);
        alert('Error loading invoice');
        this.router.navigate(['/list']);
      },
    });
  }

  calculateTotal() {
    this.invoice.total = this.invoice.items.reduce((sum, item) => {
      return sum + item.quantity * item.price;
    }, 0);
  }

  addNewItem() {
    this.invoice.items.push({
      itemName: '',
      quantity: 1,
      price: 0,
    });
  }

  removeItem(index: number) {
    this.invoice.items.splice(index, 1);
    this.calculateTotal();
  }

  saveInvoice() {
    this.calculateTotal();
    this.http.put(`${this.url}/${this.invoice.id}`, this.invoice).subscribe({
      next: (response) => {
        alert('Invoice updated successfully');
        console.log('Invoice updated:', response);
        this.router.navigate(['/list']);
      },
      error: (err) => {
        alert('Error updating invoice: ' + err.message);
        console.error('Error:', err);
      },
    });
  }

  discard() {
    if (confirm('Are you sure you want to discard changes?')) {
      this.router.navigate(['/list']);
    }
  }

  goBack() {
    this.router.navigate(['/list']);
  }
}
