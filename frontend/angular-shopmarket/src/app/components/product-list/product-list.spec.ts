import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ProductList } from './product-list';
import { ProductService } from '../../services/product';

describe('ProductList', () => {
  let fixture: ComponentFixture<ProductList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductList],
      providers: [
        // fake service: no real HTTP call in a unit test
        { provide: ProductService, useValue: { getProductCatalog: () => of({ products: [], categories: [] }) } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductList);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });
});