import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import TypeBadge from '../components/TypeBadge';
import type Pokemon from '../models/pokemon';
import PokemonService from '../services/pokemonService';

const formatDate = (value?: string): string => {
  if (!value) return 'Inconnue';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('fr-FR');
};

export default function PokemonDetails() {
  const { id } = useParams<{ id: string }>();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    PokemonService.getPokemon(id)
      .then((result) => {
        if (cancelled) return;
        setPokemon(result);
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (status === 'loading') {
    return <p className="text-center text-slate-400 py-20">Chargement…</p>;
  }

  if (status === 'error' || !pokemon) {
    return (
      <div className="text-center py-20">
        <p className="text-xl text-slate-400">
          {status === 'error' ? "Impossible de joindre l'API." : 'Pokémon non trouvé.'}
        </p>
        <Link to="/pokemons" className="text-amber-400 underline mt-4 inline-block">
          Retour à la liste des Pokémons
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto py-12 px-4 text-center">
      <h1 className="text-3xl font-extrabold text-slate-100 mb-2">
        Détails du Pokémon {pokemon.name}
      </h1>
      <p className="text-slate-400 text-sm mb-6">
        Informations détaillées sur le pokémon sélectionné.
      </p>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl mb-6">
        <div className="space-y-2 text-slate-300 text-base mb-6">
          <p><span className="font-semibold text-white">Nom :</span> {pokemon.name}</p>
          <p><span className="font-semibold text-white">Points de vie :</span> {pokemon.hp}</p>
          <p><span className="font-semibold text-white">Dégâts :</span> {pokemon.cp}</p>
          <p className="flex justify-center items-center gap-2">
            <span className="font-semibold text-white">Types :</span>
            {pokemon.types.map((type) => (
              <TypeBadge key={type} type={type} />
            ))}
          </p>
          <p><span className="font-semibold text-white">Créé le :</span> {formatDate(pokemon.created)}</p>
        </div>

        <div className="flex justify-center">
          <img
            src={pokemon.picture}
            alt={pokemon.name}
            className="w-48 h-48 object-contain filter drop-shadow-lg"
          />
        </div>

        <div className="flex justify-end mt-4">
          <Link
            to={`/pokemon/edit/${pokemon.id}`}
            title="Modifier ce pokémon"
            aria-label="Modifier ce pokémon"
            className="w-7 h-7 rounded-full bg-slate-700 hover:bg-amber-500 hover:text-slate-950 text-white flex items-center justify-center text-sm font-bold italic font-serif transition-colors"
          >
            i
          </Link>
        </div>
      </div>

      <Link
        to="/pokemons"
        className="text-slate-400 hover:text-amber-400 transition-colors text-sm underline"
      >
        Retour à la liste des Pokémons
      </Link>
    </div>
  );
}
