import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private storageKey = 'sms_user';

  // Example login: save role in localStorage:
  login(username: string, role: 'Admin' | 'Instructor') {
    const user = { username, role };
    localStorage.setItem(this.storageKey, JSON.stringify(user));
  }

  logout() {
    localStorage.removeItem(this.storageKey);
  }

  getUser() {
    const raw = localStorage.getItem(this.storageKey);
    return raw ? JSON.parse(raw) : null;
  }

  isAdmin(): boolean {
    const u = this.getUser();
    // return u && u.role === 'Admin';
    return localStorage.getItem('role') === 'admin';
  }
}