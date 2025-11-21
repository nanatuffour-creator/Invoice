import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Invoice } from '../../interface/invoice';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class InvoiceListService {
  http = inject(HttpClient);
  url = 'http://localhost:3000/invoices';

  getInvoices(): Observable<Invoice[]> {
    return this.http.get<Invoice[]>(`${this.url}`);
  }
}
