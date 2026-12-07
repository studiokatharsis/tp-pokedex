import type Pokemon from '../models/pokemon';
import type { PokemonData } from '../models/pokemon';
import { POKEMONS_URL } from '../config';
import AuthenticationService from './authenticationService';

const normalize = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();

export default class PokemonService {
  private static headers(withBody = false): HeadersInit {
    return {
      Accept: 'application/json',
      ...(withBody ? { 'Content-Type': 'application/json' } : {}),
      ...AuthenticationService.getAuthHeaders(),
    };
  }

  private static checkResponse(response: Response): void {
    if (!response.ok) {
      if (response.status === 401) {
        AuthenticationService.logout(); 
      }
      throw new Error(`Erreur HTTP ${response.status}`);
    }
  }

  private static async readBody<T>(response: Response): Promise<T> {
    const text = await response.text();
    return (text ? JSON.parse(text) : {}) as T;
  }

  static async getPokemons(): Promise<Pokemon[]> {
    try {
      const response = await fetch(POKEMONS_URL, { headers: this.headers() });
      this.checkResponse(response);
      return await this.readBody<Pokemon[]>(response);
    } catch (error) {
      return this.handleError(error);
    }
  }

  static async getPokemon(id: number | string): Promise<Pokemon | null> {
    try {
      const response = await fetch(`${POKEMONS_URL}/${id}`, {
        headers: this.headers(),
      });
      if (response.status === 404) return null;
      this.checkResponse(response);
      const data = await this.readBody<Pokemon>(response);
      return this.isEmpty(data) ? null : data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  static isEmpty(data: object): boolean {
    return Object.keys(data).length === 0;
  }

  static async updatePokemon(pokemon: Pokemon): Promise<Pokemon> {
    try {
      const response = await fetch(`${POKEMONS_URL}/${pokemon.id}`, {
        method: 'PUT',
        body: JSON.stringify(pokemon),
        headers: this.headers(true),
      });
      this.checkResponse(response);
      return await this.readBody<Pokemon>(response);
    } catch (error) {
      return this.handleError(error);
    }
  }

  static async deletePokemon(pokemon: Pokemon): Promise<object> {
    try {
      const response = await fetch(`${POKEMONS_URL}/${pokemon.id}`, {
        method: 'DELETE',
        headers: this.headers(),
      });
      this.checkResponse(response);
      return await this.readBody<object>(response);
    } catch (error) {
      return this.handleError(error);
    }
  }

  static async addPokemon(pokemon: PokemonData): Promise<Pokemon> {
    try {
      const response = await fetch(POKEMONS_URL, {
        method: 'POST',
        body: JSON.stringify(pokemon),
        headers: this.headers(true),
      });
      this.checkResponse(response);
      return await this.readBody<Pokemon>(response);
    } catch (error) {
      return this.handleError(error);
    }
  }

  static async searchPokemons(term: string): Promise<Pokemon[]> {
    const pokemons = await this.getPokemons();
    const search = normalize(term);
    if (search === '') return pokemons;
    return pokemons.filter((pokemon) => normalize(pokemon.name).includes(search));
  }

  static handleError(error: unknown): never {
    console.error('Une erreur est survenue :', error);
    throw error;
  }
}
