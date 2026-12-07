import { useState } from 'react';
import { type Pokemon } from "../types/pokemon";

// Tableau initial de données
const POKEMONS_INITIAUX: Pokemon[] = [
  {
    id: 1,
    nom: "Pikachu",
    type: "Électrique ⚡",
    niveau: 25,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    estEvolue: false,
    estCapture: false,
  },
  {
    id: 2,
    nom: "Dracaufeu",
    type: "Feu 🔥",
    niveau: 36,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
    estEvolue: true,
    estCapture: false,
  },
  {
    id: 3,
    nom: "Carapuce",
    type: "Eau 💧",
    niveau: 12,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png",
    estEvolue: false,
    estCapture: true,
  },
  {
    id: 4,
    nom: "Bulbizarre",
    type: "Plante 🌿",
    niveau: 15,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
    estEvolue: false,
    estCapture: false,
  },
  {
    id: 5,
    nom: "Zorua",
    type: "Ténèbres",
    niveau: 20,
    image: "https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/570.png",
    estEvolue: false,
    estCapture: true,
  },
];

export default function Pokedex() {
  const [pokemons, setPokemons] = useState<Pokemon[]>(POKEMONS_INITIAUX);

  const basculerCapture = (id: number) => {
    const nouvelleListe = pokemons.map((pokemon) => {
      if (pokemon.id === id) {
        return { ...pokemon, estCapture: !pokemon.estCapture };
      }
      return pokemon;
    });
    setPokemons(nouvelleListe);
  };

  return (
    <div className="min-h-screen p-8 bg-slate-900">
      <h1 className="text-3xl font-bold text-center mb-8 text-indigo-400">
        Mon Pokédex
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {/* BOUCLE */}
        {pokemons.map((pokemon) => (
          <div
            key={pokemon.id}
            className="rounded-2xl overflow-hidden shadow-xl bg-slate-800 text-white border border-slate-700 flex flex-col justify-between"
          >
            {/* En-tête */}
            <div className="bg-amber-500 p-4 flex justify-between items-center text-slate-900 font-bold">
              <span className="text-lg uppercase tracking-wider">{pokemon.nom}</span>
              <span className="bg-white-80 px-3 py-1 rounded-full text-xs shadow-sm">
                Niv. {pokemon.niveau}
              </span>
            </div>

            {/* Image du Pokémon */}
            <div className="p-4 flex justify-center bg-slate-800-50">
              <img src={pokemon.image} alt={pokemon.nom} className="h-40 object-contain" />
            </div>

            {/* Informations et type */}
            <div className="p-4 space-y-2">
              <p className="text-sm text-slate-400">
                Type : <span className="text-white font-medium">{pokemon.type}</span>
              </p>

              {/* Afficher si le Pokémon est capturé ou non */}
              <div className="pt-1">
                {pokemon.estCapture ? (
                  <span className="text-emerald-400 font-bold text-sm">Capturé</span>
                ) : (
                  <span className="text-slate-400 text-sm">Non capturé</span>
                )}
              </div>

              {/* Badge Pokémon Évolué */}
              {pokemon.estEvolue && (
                <span className="inline-block mt-2 bg-purple-600 text-white text-xs px-3 py-1 rounded-full">
                 Pokémon Évolué
                </span>
              )}
            </div>

            {/* Bouton d'action Capturer / Relâcher */}
            <div className="p-4 pt-0">
              <button
                onClick={() => basculerCapture(pokemon.id)}
                className={`w-full py-2 rounded-lg font-medium text-sm transition-colors cursor-pointer ${
                  pokemon.estCapture
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                }`}
              >
                {pokemon.estCapture ? 'Relâcher' : 'Capturer'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}