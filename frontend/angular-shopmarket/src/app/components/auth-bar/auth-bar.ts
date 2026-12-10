import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import Keycloak from 'keycloak-js';

@Component({
  selector: 'app-auth-bar',
  templateUrl: './auth-bar.html',
})
export class AuthBar {
  private readonly keycloak = inject(Keycloak);
  private readonly http = inject(HttpClient);

  readonly loggedIn = this.keycloak.authenticated ?? false;
  readonly username = this.keycloak.tokenParsed?.['preferred_username'] as string | undefined;
  readonly apiResult = signal('');

  login(): void {
    void this.keycloak.login();
  }

  register(): void {
    void this.keycloak.register();
  }

  logout(): void {
    void this.keycloak.logout({ redirectUri: window.location.origin });
  }

  callMe(): void {
    this.call('http://localhost:8080/api/me');
  }

  callAdmin(): void {
    this.call('http://localhost:8080/api/admin/ping');
  }

  callMyOrders(): void {
    this.call('http://localhost:8080/api/orders/me');
  }

  private call(url: string): void {
    this.http.get(url).subscribe({
      next: body => this.apiResult.set(JSON.stringify(body, null, 2)),
      error: (error: { status: number; statusText: string }) =>
        this.apiResult.set(`${error.status} ${error.statusText}`),
    });
  }
}
