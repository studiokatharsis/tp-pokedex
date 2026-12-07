export default interface Pokemon {
  id: number | string;
  name: string;
  hp: number;
  cp: number;
  picture: string;
  types: string[];
  created?: string;
}
export type PokemonData = Omit<Pokemon, 'id' | 'created'>;

export const POKEMON_TYPES = [
  'Plante',
  'Feu',
  'Eau',
  'Insecte',
  'Normal',
  'Electrik',
  'Poison',
  'Fée',
  'Vol',
  'Combat',
  'Psy',
  'Dragon',
] as const;

const TYPE_COLORS: Record<string, string> = {
  Plante: 'bg-green-500 text-white',
  Feu: 'bg-red-500 text-white',
  Eau: 'bg-blue-500 text-white',
  Insecte: 'bg-lime-500 text-slate-950',
  Normal: 'bg-gray-400 text-slate-950',
  Electrik: 'bg-yellow-400 text-slate-950',
  Poison: 'bg-purple-500 text-white',
  Fée: 'bg-pink-400 text-slate-950',
  Vol: 'bg-sky-500 text-white',
  Combat: 'bg-orange-600 text-white',
  Psy: 'bg-fuchsia-500 text-white',
  Dragon: 'bg-indigo-500 text-white',
};

export const typeColor = (type: string): string =>
  TYPE_COLORS[type] ?? 'bg-slate-500 text-white';
