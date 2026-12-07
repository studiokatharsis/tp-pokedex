import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import type Pokemon from '../models/pokemon';
import type { PokemonData } from '../models/pokemon';
import { POKEMON_TYPES } from '../models/pokemon';
import TypeBadge from './TypeBadge';

type PokemonFormProps = {
  title: string;
  pokemon?: Pokemon; 
  cancelTo: string;
  onSubmit: (data: PokemonData) => Promise<void>;
};

type Errors = {
  name?: string;
  hp?: string;
  cp?: string;
  picture?: string;
  types?: string;
};

const inputClass =
  'w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors';

export default function PokemonForm({
  title,
  pokemon,
  cancelTo,
  onSubmit,
}: PokemonFormProps) {
  const [name, setName] = useState(pokemon?.name ?? '');
  const [hp, setHp] = useState(String(pokemon?.hp ?? 10));
  const [cp, setCp] = useState(String(pokemon?.cp ?? 1));
  const [picture, setPicture] = useState(pokemon?.picture ?? '');
  const [types, setTypes] = useState<string[]>(pokemon?.types ?? []);
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const hasType = (type: string) => types.includes(type);

  const handleTypeChange = (type: string, e: ChangeEvent<HTMLInputElement>) => {
    setTypes(e.target.checked ? [...types, type] : types.filter((t) => t !== type));
  };

  const validate = (): Errors => {
    const newErrors: Errors = {};
    if (name.trim().length < 3 || name.trim().length > 25) {
      newErrors.name = '❌ Le nom doit faire entre 3 et 25 caractères.';
    }
    const hpValue = Number(hp);
    if (hp.trim() === '' || !Number.isInteger(hpValue) || hpValue < 1 || hpValue > 999) {
      newErrors.hp = '❌ Les points de vie doivent être un entier entre 1 et 999.';
    }
    const cpValue = Number(cp);
    if (cp.trim() === '' || !Number.isInteger(cpValue) || cpValue < 0 || cpValue > 99) {
      newErrors.cp = '❌ Les dégâts doivent être un entier entre 0 et 99.';
    }
    if (!/^https?:\/\/.+/i.test(picture.trim())) {
      newErrors.picture = "❌ L'image doit être une URL (http ou https).";
    }
    if (types.length === 0) {
      newErrors.types = '❌ Il faut au moins un type.';
    } else if (types.length > 3) {
      newErrors.types = '❌ Un pokémon ne peut pas avoir plus de 3 types.';
    }
    return newErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    setSubmitError(null);
    onSubmit({
      name: name.trim(),
      hp: Number(hp),
      cp: Number(cp),
      picture: picture.trim(),
      types,
    }).catch(() => {
      setSubmitError("L'enregistrement a échoué. Vérifiez que l'API est joignable.");
      setIsSubmitting(false);
    });
  };

  return (
    <div className="max-w-md mx-auto py-12 px-4">
      <h1 className="text-2xl font-extrabold text-slate-100 text-center mb-6">
        {title}
      </h1>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5"
      >
        {picture.trim() !== '' && (
          <div className="flex justify-center">
            <img
              src={picture}
              alt={name || 'Aperçu'}
              className="w-40 h-40 object-contain filter drop-shadow-lg"
            />
          </div>
        )}

        <div>
          <label htmlFor="name" className="block text-sm font-bold mb-1">Nom</label>
          <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="hp" className="block text-sm font-bold mb-1">Point de vie</label>
          <input id="hp" type="number" value={hp} onChange={(e) => setHp(e.target.value)} className={inputClass} />
          {errors.hp && <p className="text-red-500 text-sm mt-1">{errors.hp}</p>}
        </div>

        <div>
          <label htmlFor="cp" className="block text-sm font-bold mb-1">Dégâts</label>
          <input id="cp" type="number" value={cp} onChange={(e) => setCp(e.target.value)} className={inputClass} />
          {errors.cp && <p className="text-red-500 text-sm mt-1">{errors.cp}</p>}
        </div>

        <div>
          <label htmlFor="picture" className="block text-sm font-bold mb-1">Image (URL)</label>
          <input id="picture" type="url" value={picture} onChange={(e) => setPicture(e.target.value)} className={inputClass} />
          {errors.picture && <p className="text-red-500 text-sm mt-1">{errors.picture}</p>}
        </div>

        <fieldset>
          <legend className="block text-sm font-bold mb-2">Types</legend>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {POKEMON_TYPES.map((type) => (
              <label key={type} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasType(type)}
                  onChange={(e) => handleTypeChange(type, e)}
                />
                <TypeBadge type={type} />
              </label>
            ))}
          </div>
          {errors.types && <p className="text-red-500 text-sm mt-1">{errors.types}</p>}
        </fieldset>

        {submitError && (
          <p role="alert" className="text-red-400 text-sm">{submitError}</p>
        )}

        <div className="flex items-center justify-between pt-2">
          <Link to={cancelTo} className="text-slate-400 hover:text-amber-400 text-sm underline">
            Annuler
          </Link>
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-medium text-sm px-6 py-2 rounded-lg cursor-pointer transition-colors"
          >
            Valider
          </button>
        </div>
      </form>
    </div>
  );
}
