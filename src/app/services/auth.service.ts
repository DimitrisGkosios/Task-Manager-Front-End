import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Observable, BehaviorSubject } from 'rxjs';

interface LoginResponse {
  token: string;
}

interface RegisterRequest {
  username: string;
  password: string;
  // αν έχεις και άλλα πεδία, πρόσθεσέ τα εδώ
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenKey = 'jwt_token';
  private usernameKey = 'auth_username';
  private apiUrl = 'http://localhost:8080/api/auth';

  private _isLoggedIn = new BehaviorSubject<boolean>(this.hasToken());
  isLoggedIn$ = this._isLoggedIn.asObservable();

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<LoginResponse> {
  return this.http.post<LoginResponse>(`${this.apiUrl}/login`, { username, password }).pipe(
    tap(res => {
      localStorage.setItem(this.tokenKey, res.token);
      localStorage.setItem('username', username);  // <== Εδώ αποθηκεύεις το username
      this._isLoggedIn.next(true);
    })
  );
}

  register(user: RegisterRequest): Observable<string> {
    return this.http.post(this.apiUrl + '/register', user, { responseType: 'text' });
  }

  logout() {
  localStorage.removeItem(this.tokenKey);
  localStorage.removeItem('username');  // Αφαιρούμε και το username
  this._isLoggedIn.next(false);
}

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getUsername(): string | null {
  return localStorage.getItem('username');
}

  private hasToken(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }
}