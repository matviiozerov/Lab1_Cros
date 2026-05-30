import { TestBed } from '@angular/core/testing';
import { RecursionService } from './recursion.service'; 

describe('RecursionService', () => {
  let service: RecursionService; 

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RecursionService); 
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});