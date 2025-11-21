import { TestBed } from '@angular/core/testing';

import { NewInvoice } from './new-invoice';

describe('NewInvoice', () => {
  let service: NewInvoice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NewInvoice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
