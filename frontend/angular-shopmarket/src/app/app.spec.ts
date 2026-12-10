import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import Keycloak from 'keycloak-js';
import { App } from './app';
import { ProductService } from './services/product';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        // fake Keycloak: a logged-out user, no redirection
        { provide: Keycloak, useValue: { authenticated: false, tokenParsed: undefined, login: () => {}, register: () => {}, logout: () => {} } },
        { provide: ProductService, useValue: { getProductCatalog: () => of({ products: [], categories: [] }) } },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });
});