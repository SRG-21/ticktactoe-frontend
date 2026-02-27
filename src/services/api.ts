import {
  RegisterResponse,
  CreateGameResponse,
  JoinGameResponse,
  ValidateResponse,
  GameHistoryResponse,
  APIError,
  SignUpResponse,
  SignInResponse,
  MeResponse,
} from '@/types/api';

class APIService {
  private baseURL: string;

  constructor() {
    this.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
  }

  private getAuthToken(): string | null {
    // Get token from localStorage (zustand persist)
    try {
      const authData = localStorage.getItem('tictactoe-auth');
      if (authData) {
        const parsed = JSON.parse(authData);
        return parsed.state?.token || null;
      }
    } catch {
      return null;
    }
    return null;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    authenticated: boolean = false
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    // Add auth header if authenticated request
    if (authenticated) {
      const token = this.getAuthToken();
      if (token) {
        (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
      }
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (!response.ok) {
        const error: APIError = await response.json();
        throw new Error(error.message || 'API request failed');
      }

      return await response.json();
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Network error');
    }
  }

  // ========== Auth Methods ==========

  async signup(email: string, password: string, displayName?: string): Promise<SignUpResponse> {
    return this.request<SignUpResponse>('/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, displayName }),
    });
  }

  async signin(email: string, password: string): Promise<SignInResponse> {
    return this.request<SignInResponse>('/signin', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async signout(): Promise<{ success: boolean }> {
    return this.request<{ success: boolean }>('/signout', {
      method: 'POST',
    }, true);
  }

  async getMe(): Promise<MeResponse> {
    return this.request<MeResponse>('/me', {
      method: 'GET',
    }, true);
  }

  // ========== Legacy Auth (anonymous play) ==========

  async register(displayName?: string): Promise<RegisterResponse> {
    return this.request<RegisterResponse>('/register', {
      method: 'POST',
      body: JSON.stringify({ displayName }),
    });
  }

  // ========== Game Methods ==========

  async createGame(playerId: string, token: string): Promise<CreateGameResponse> {
    return this.request<CreateGameResponse>('/create', {
      method: 'POST',
      body: JSON.stringify({ playerId, token }),
    });
  }

  async joinGame(gameId: string, playerId: string, token: string): Promise<JoinGameResponse> {
    return this.request<JoinGameResponse>('/join', {
      method: 'POST',
      body: JSON.stringify({ gameId, playerId, token }),
    });
  }

  async validateToken(token: string): Promise<ValidateResponse> {
    return this.request<ValidateResponse>('/validate', {
      method: 'POST',
      body: JSON.stringify({ token }),
    });
  }

  async getGameHistory(gameId: string): Promise<GameHistoryResponse> {
    return this.request<GameHistoryResponse>(`/games/${gameId}`);
  }
}

export const api = new APIService();
export default api;
