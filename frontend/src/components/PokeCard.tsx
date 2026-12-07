import { useState } from 'react';
import { Link } from 'react-router-dom';
import type Pokemon from '../models/pokemon';
import TypeBadge from './TypeBadge';

type PokeCardProps = {
  pokemon: Pokemon;
  onDelete: (pokemon: Pokemon) => void;
  borderColor?: string;
};

export default function PokeCard({
  pokemon,
  onDelete,
  borderColor = 'border-slate-800',
}: PokeCardProps) {
  const [isHovered, setIsHovered] = useState<boolean>(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative bg-slate-900 rounded-2xl p-4 flex flex-col justify-between border-2 transition-all duration-300 shadow-lg ${
        isHovered ? 'border-amber-500 scale-[1.02]' : borderColor
      }`}
    >
      <div className="bg-amber-500 rounded-xl px-4 py-2 flex justify-between items-center text-slate-950 font-black tracking-wide">
        <span className="uppercase text-sm">{pokemon.name}</span>
        {/* la croix supprime le Pokémon via l'API (requête DELETE) */}
        <button
          type="button"
          onClick={() => onDelete(pokemon)}
          title="Supprimer ce pokémon"
          aria-label={`Supprimer ${pokemon.name}`}
          className="text-red-700 hover:text-red-900 text-lg leading-none cursor-pointer"
        >
          ✕
        </button>
      </div>

      <div className="flex justify-center items-center py-6">
        <Link to={`/pokemon/${pokemon.id}`} className="cursor-pointer">
          <img
            src={pokemon.picture}
            alt={pokemon.name}
            className="w-32 h-32 object-contain filter drop-shadow-md transition-transform duration-300 hover:scale-110"
          />
        </Link>
      </div>

      <div className="space-y-3 text-center">
        <div className="text-sm text-slate-300">
          PV : <span className="font-semibold text-white">{pokemon.hp}</span>
          {' · '}
          Dégâts : <span className="font-semibold text-white">{pokemon.cp}</span>
        </div>
        <div className="flex justify-center gap-2 flex-wrap">
          {pokemon.types.map((type) => (
            <TypeBadge key={type} type={type} />
          ))}
        </div>
      </div>
    </div>
  );
}
