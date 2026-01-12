import { TestBed } from '@angular/core/testing';

import { Buildpizza } from './buildpizza';

describe('Buildpizza', () => {
  let service: Buildpizza;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Buildpizza);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
