import { API_MODE, LOGIN_URL, USERS_URL } from '../config';

const TOKEN_KEY = 'authToken';

type Listener = () => void;

export default class AuthenticationService {
  private static listeners = new Set<Listener>();


  static subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private static notify(): void {
    this.listeners.forEach((listener) => listener());
  }

  static getToken(): string | null {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  }

  private static setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
    this.notify();
  }

  private static isExpired(token: string): boolean {
    const parts = token.split('.');
    if (parts.length !== 3) return false; // ps un JWT (mode json-server)
    try {
      const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(atob(base64));
      return typeof payload.exp === 'number' && payload.exp * 1000 < Date.now();
    } catch {
      return false;
    }
  }

  static isAuthenticated(): boolean {
    const token = this.getToken();
    return token !== null && !this.isExpired(token);
  }

  static getAuthHeaders(): Record<string, string> {
    const token = this.getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  static async login(email: string, password: string): Promise<boolean> {
    try {
      if (API_MODE === 'jwt') {
        // POST /api/login -> { token }
        const response = await fetch(LOGIN_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({ email, password }),
        });
        if (!response.ok) return false;

        const data = await response.json();
        if (!data.token) return false;
        this.setToken(data.token);
        return true;
      }

      const response = await fetch(
        `${USERS_URL}?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`,
      );
      if (!response.ok) return false;

      const users = await response.json();
      if (Array.isArray(users) && users.length > 0) {
        this.setToken(`json-server-token-${users[0].id}`);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  }

  static logout(): void {
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {
    }
    this.notify();
  }
}
