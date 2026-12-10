import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ProductService } from '../services/product';
import { environment } from '../../environments/environment';

describe('ProductService', () => {
  let service: ProductService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ProductService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());   // no unexpected HTTP call

  it('combines products and category names in one catalog', () => {
    let result: { products: unknown[]; categories: string[] } | undefined;
    service.getProductCatalog().subscribe(catalog => (result = catalog));

    http.expectOne(`${environment.apiUrl}/products?size=100`)
      .flush({ content: [{ id: 1, name: 'Book' }], page: 0, size: 100, totalElements: 1, totalPages: 1 });
    http.expectOne(`${environment.apiUrl}/product-categories`)
      .flush([{ id: 1, categoryName: 'Books' }]);

    expect(result?.products.length).toBe(1);
    expect(result?.categories).toEqual(['Books']);
  });
});