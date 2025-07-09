import { TestBed } from '@angular/core/testing';

import { QuakeCatalogService } from './quake-catalog.service';

describe('QuakeCatalogService', () => {
  let service: QuakeCatalogService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(QuakeCatalogService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
