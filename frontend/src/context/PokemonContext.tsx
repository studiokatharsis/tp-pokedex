import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Pokemon } from '../types/pokemon';
import POKEMONS_INITIAUX from '../datas/pokemon';

type PokemonContextType = {
  pokemons: Pokemon[];
  removePokemon: (id: number) => void;
  updatePokemon: (pokemon: Pokemon) => void;
};

const PokemonContext = createContext<PokemonContextType | null>(null);

export function PokemonProvider({ children }: { children: ReactNode }) {
  const [pokemons, setPokemons] = useState<Pokemon[]>(POKEMONS_INITIAUX);

  const removePokemon = (id: number) => {
    setPokemons((prev) => prev.filter((p) => p.id !== id));
  };

  const updatePokemon = (updated: Pokemon) => {
    setPokemons((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  return (
    <PokemonContext.Provider value={{ pokemons, removePokemon, updatePokemon }}>
      {children}
    </PokemonContext.Provider>
  );
}

export function usePokemons() {
  const ctx = useContext(PokemonContext);
  if (!ctx) {
    throw new Error('usePokemons doit être utilisé dans un <PokemonProvider>');
  }
  return ctx;
}
