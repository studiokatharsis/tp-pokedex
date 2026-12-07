import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import AuthenticationService from '../services/authenticationService';

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const isAuthenticated = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    AuthenticationService.logout();
    setIsOpen(false);
    navigate('/login');
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `transition-colors hover:text-amber-400 ${
      isActive ? 'text-amber-400 font-bold' : 'text-slate-300'
    }`;

  return (
    <nav className="bg-slate-900 text-white p-4 border-b border-slate-800">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <span className="font-extrabold text-xl text-rose-500">Pokédex</span>

        {/* Menu Desktop */}
        <div className="hidden md:flex gap-6">
          <NavLink to="/" className={linkClass}>Accueil</NavLink>
          <NavLink to="/about" className={linkClass}>À propos</NavLink>
          <NavLink to="/pokemons" className={linkClass}>Pokémons</NavLink>
          {isAuthenticated ? (
            <button onClick={handleLogout} className="text-slate-300 hover:text-rose-400 transition-colors cursor-pointer">
              Déconnexion
            </button>
          ) : (
            <NavLink to="/login" className={linkClass}>Connexion</NavLink>
          )}
        </div>

        {/* bouton burger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl px-2 py-1 focus:outline-none"
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* menu mobile */}
      {isOpen && (
        <div className="md:hidden flex flex-col gap-3 mt-3 pt-3 border-t border-slate-800">
          <NavLink to="/" onClick={() => setIsOpen(false)} className={linkClass}>
            Accueil
          </NavLink>
          <NavLink to="/about" onClick={() => setIsOpen(false)} className={linkClass}>
            À propos
          </NavLink>
          <NavLink to="/pokemons" onClick={() => setIsOpen(false)} className={linkClass}>
            Pokémons
          </NavLink>
          {isAuthenticated ? (
            <button onClick={handleLogout} className="text-left text-slate-300 hover:text-rose-400 transition-colors cursor-pointer">
              Déconnexion
            </button>
          ) : (
            <NavLink to="/login" onClick={() => setIsOpen(false)} className={linkClass}>
              Connexion
            </NavLink>
          )}
        </div>
      )}
    </nav>
  );
}