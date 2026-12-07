import { useNavigate } from 'react-router-dom';
import PokemonForm from '../components/PokemonForm';
import type { PokemonData } from '../models/pokemon';
import PokemonService from '../services/pokemonService';

export default function PokemonAdd() {
  const navigate = useNavigate();

  // Création via une requête POST
  const handleAdd = (data: PokemonData): Promise<void> =>
    PokemonService.addPokemon(data).then(() => {
      navigate('/pokemons');
    });

  return (
    <PokemonForm
      title="Ajouter un Pokémon"
      cancelTo="/pokemons"
      onSubmit={handleAdd}
    />
  );
}
