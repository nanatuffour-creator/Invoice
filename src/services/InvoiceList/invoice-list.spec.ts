import { TestBed } from '@angular/core/testing';

import { InvoiceList } from './invoice-list';

describe('InvoiceList', () => {
  let service: InvoiceList;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InvoiceList);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
