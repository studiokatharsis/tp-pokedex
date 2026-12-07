import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AuthenticationService from '../services/authenticationService';

type Field = {
  value: string;
  error?: string;
  isValid?: boolean;
};

type Form = {
  email: Field;
  password: Field;
};

const inputClass =
  'w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/pokemons';

  const [form, setForm] = useState<Form>({
    email: { value: '' },
    password: { value: '' },
  });
  const [message, setMessage] = useState<string>(
    'Vous êtes déconnecté. (test@example.com / password123)',
  );

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: { value } });
  };

  const validateForm = (): boolean => {
    const emailValid = /^\S+@\S+\.\S+$/.test(form.email.value);
    const passwordValid = form.password.value.length >= 6;

    setForm({
      email: {
        value: form.email.value,
        isValid: emailValid,
        error: emailValid ? '' : "Votre adresse email n'est pas valide.",
      },
      password: {
        value: form.password.value,
        isValid: passwordValid,
        error: passwordValid
          ? ''
          : 'Votre mot de passe doit faire au moins 6 caractères de long.',
      },
    });
    return emailValid && passwordValid;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    setMessage('👉 Tentative de connexion en cours ...');
    AuthenticationService.login(form.email.value, form.password.value).then(
      (isAuthenticated) => {
        if (!isAuthenticated) {
          setMessage('🔐 Identifiant ou mot de passe incorrect.');
          return;
        }
        navigate(from, { replace: true });
      },
    );
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex justify-center py-16 px-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 shadow-xl rounded-2xl px-8 pt-6 pb-8 space-y-5">
        <h1 className="text-2xl font-extrabold text-slate-100 text-center">Connexion</h1>

        {message && (
          <div className="bg-slate-800 border border-slate-600 text-slate-300 px-4 py-3 rounded text-sm">
            {message}
          </div>
        )}

        <div>
          <label htmlFor="email" className="block text-sm font-bold mb-1">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            autoComplete="username"
            className={inputClass}
            value={form.email.value}
            onChange={handleInputChange}
          />
          {form.email.error && (
            <p className="text-red-500 text-sm mt-1">{form.email.error}</p>
          )}
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-bold mb-1">Mot de passe</label>
          <input
            id="password"
            type="password"
            name="password"
            autoComplete="current-password"
            className={inputClass}
            value={form.password.value}
            onChange={handleInputChange}
          />
          {form.password.error && (
            <p className="text-red-500 text-sm mt-1">{form.password.error}</p>
          )}
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm px-6 py-2 rounded-lg cursor-pointer transition-colors"
          >
            Valider
          </button>
        </div>
      </div>
    </form>
  );
}
