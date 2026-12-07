
export type ApiMode = 'json-server' | 'jwt';

export const API_MODE: ApiMode =
  import.meta.env.VITE_API_MODE === 'jwt' ? 'jwt' : 'json-server';

export const API_URL: string = (
  import.meta.env.VITE_API_URL ?? 'http://localhost:3001'
).replace(/\/$/, '');

export const POKEMONS_URL: string =
  API_MODE === 'jwt' ? `${API_URL}/api/pokemons` : `${API_URL}/pokemons`;

export const LOGIN_URL: string = `${API_URL}${
  import.meta.env.VITE_LOGIN_PATH ?? '/api/login'
}`;

export const USERS_URL: string = `${API_URL}/users`;
