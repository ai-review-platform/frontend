import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class AuthApi {
  private readonly http = inject(HttpClient);
  checkSession(): Observable<unknown> {
    return this.http.get<unknown>('/api/auth/session', {
      withCredentials: true,
    });
  }
}
