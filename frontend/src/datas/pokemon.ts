import type { Pokemon } from '../types/pokemon';

const POKEMONS_INITIAUX: Pokemon[] = [
  {
    id: 1,
    nom: 'Pikachu',
    type: 'Électrik ⚡',
    niveau: 25,
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
    estEvolue: false,
    estCapture: false,
  },
  {
    id: 2,
    nom: 'Dracaufeu',
    type: 'Feu 🔥',
    niveau: 36,
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png',
    estEvolue: true,
    estCapture: false,
  },
  {
    id: 3,
    nom: 'Carapuce',
    type: 'Eau 💧',
    niveau: 12,
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png',
    estEvolue: false,
    estCapture: true,
  },
  {
    id: 4,
    nom: 'Bulbizarre',
    type: 'Plante 🍃',
    niveau: 15,
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png',
    estEvolue: false,
    estCapture: false,
  },
  {
    id: 5,
    nom: "Zorua",
    type: "Ténèbres",
    niveau: 67,
    image: "https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/570.png",
    estEvolue: false,
    estCapture: true,
  },
];

export default POKEMONS_INITIAUX;