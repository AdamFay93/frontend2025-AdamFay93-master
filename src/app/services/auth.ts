import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

interface JwtPayload {
  userId: string;
  username: string;
  iat: number;
  exp: number;
}

interface LoginResponse {
  token: string;
  user: { id: string; username: string; email: string };
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:3002/api/user/login';
  constructor(private http: HttpClient) {}
  login(email: string, password: string, username?: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.apiUrl, { email, password, username });
  }
  saveToken(token: string) {
    localStorage.setItem('token', token);
  }
  getToken(): string | null {
    return localStorage.getItem('token');
  }
  logout() {
    localStorage.removeItem('token');
  }
  isLoggedIn(): boolean {
  return !!this.getToken(); // true if token exists
}
getUserId(): string | null {
    const token = this.getToken();
    if (!token) return null;

    try {
      const decoded = jwtDecode<JwtPayload>(token);
      return decoded.userId;
    } catch (error) {
      console.error('Invalid token', error);
      return null;
    }
  }
}
