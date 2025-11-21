import { Component, inject, OnInit } from '@angular/core';
import { InvoiceListService } from '../../services/InvoiceList/invoice-list';
import { Invoice } from '../../interface/invoice';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-invoice-list',
  imports: [RouterLink],
  templateUrl: './invoice-list.html',
  styleUrl: './invoice-list.css',
})
export class InvoiceList implements OnInit {
  invoiceListservice = inject(InvoiceListService);

  invoiceList: Invoice[] = [];

  ngOnInit(): void {
    this.loadInvoices();
  }

  loadInvoices() {
    this.invoiceListservice.getInvoices().subscribe({
      next: (response: Invoice[]) => {
        this.invoiceList = response;
        console.log(response);
      },
      error: (err) => {
        alert(err);
      },
    });
  }

  loadInvoicesByDratf() {
    this.invoiceListservice.getInvoices().subscribe({
      next: (response: Invoice[]) => {
        this.invoiceList = response.filter((invoice : Invoice)=> invoice.status === "Draft");
        console.log(response);
      },
      error: (err) => {
        alert(err);
      },
    });
  }

  loadInvoicesByPending() {
    this.invoiceListservice.getInvoices().subscribe({
      next: (response: Invoice[]) => {
        this.invoiceList = response.filter((invoice : Invoice)=> invoice.status === "Pending");
        console.log(response);
      },
      error: (err) => {
        alert(err);
      },
    });
  }
  
  loadInvoicesByPaid() {
    this.invoiceListservice.getInvoices().subscribe({
      next: (response: Invoice[]) => {
        this.invoiceList = response.filter((invoice : Invoice)=> invoice.status === "Paid");
        console.log(response);
      },
      error: (err) => {
        alert(err);
      },
    });
  }
  onFilterChange(event: Event) {
    const selected = (event.target as HTMLSelectElement).value;

    switch (selected) {
      case 'all':
        this.loadInvoices();
        break;
      case 'draft':
        this.loadInvoicesByDratf();
        break;
      case 'pending':
        this.loadInvoicesByPending();
        break;
      case 'paid':
        this.loadInvoicesByPaid();
        break;
    }
  }
}
