import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PokemonForm from '../components/PokemonForm';
import type Pokemon from '../models/pokemon';
import type { PokemonData } from '../models/pokemon';
import PokemonService from '../services/pokemonService';

export default function PokemonEdit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  // GET /pokemons/:id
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

  // maj via une requête PUT
  const handleUpdate = (data: PokemonData): Promise<void> => {
    if (!pokemon) return Promise.resolve();
    return PokemonService.updatePokemon({ ...pokemon, ...data }).then(() => {
      navigate(`/pokemon/${pokemon.id}`);
    });
  };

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
          Retour à la liste des Pokémon
        </Link>
      </div>
    );
  }

  return (
    <PokemonForm
      title="Éditer le Pokémon"
      pokemon={pokemon}
      cancelTo={`/pokemon/${pokemon.id}`}
      onSubmit={handleUpdate}
    />
  );
}
