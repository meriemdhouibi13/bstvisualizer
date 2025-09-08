import { TestBed } from '@angular/core/testing';

import { Bst } from './bst';

describe('Bst', () => {
  let service: Bst;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Bst);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
