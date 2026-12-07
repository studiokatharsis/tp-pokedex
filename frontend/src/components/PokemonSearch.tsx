type PokemonSearchProps = {
  search: string;
  onSearchChange: (value: string) => void;
  selectedType: string;
  onTypeChange: (value: string) => void;
  types: string[];
};

export default function PokemonSearch({
  search,
  onSearchChange,
  selectedType,
  onTypeChange,
  types,
}: PokemonSearchProps) {
  const fieldClass =
    'bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors';

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-8">
      <input
        type="text"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Rechercher un pokémon"
        aria-label="Rechercher un pokémon"
        className={`${fieldClass} flex-grow`}
      />

      <select
        value={selectedType}
        onChange={(e) => onTypeChange(e.target.value)}
        aria-label="Filtrer par type"
        className={`${fieldClass} cursor-pointer`}
      >
        <option value="">Tous les types</option>
        {types.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>
    </div>
  );
}
