import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type Pokemon from '../models/pokemon';
import { POKEMON_TYPES } from '../models/pokemon';
import PokemonService from '../services/pokemonService';
import PokeCard from './PokeCard';
import PokemonSearch from './PokemonSearch';

export default function PokemonList() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    PokemonService.searchPokemons(search)
      .then((result) => {
        if (cancelled) return;
        setPokemons(result);
        setError(null);
      })
      .catch(() => {
        if (cancelled) return;
        setPokemons([]);
        setError("Impossible de joindre l'API.");
      });
    return () => {
      cancelled = true;
    };
  }, [search]);

  const handleDelete = (pokemon: Pokemon) => {
    PokemonService.deletePokemon(pokemon)
      .then(() =>
        setPokemons((prev) => prev.filter((p) => p.id !== pokemon.id)),
      )
      .catch(() => setError('La suppression a échoué.'));
  };

  const filteredPokemons = pokemons.filter(
    (p) => selectedType === '' || p.types.includes(selectedType),
  );

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold text-slate-100 mb-2">
          Notre Équipe composée de {filteredPokemons.length} Pokémon
          {filteredPokemons.length > 1 ? 's' : ''}
        </h1>
        <Link
          to="/pokemon/add"
          className="inline-block mt-3 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          + Ajouter un Pokémon
        </Link>
      </header>

      <PokemonSearch
        search={search}
        onSearchChange={setSearch}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        types={[...POKEMON_TYPES]}
      />

      {error && (
        <p role="alert" className="text-center text-red-400 py-6">
          {error}
        </p>
      )}

      {!error && filteredPokemons.length === 0 ? (
        <p className="text-center text-slate-400 py-12">
          Aucun pokémon ne correspond à votre recherche.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPokemons.map((pokemon) => (
            <PokeCard key={pokemon.id} pokemon={pokemon} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
