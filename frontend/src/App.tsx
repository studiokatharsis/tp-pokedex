import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import RequireAuth from './components/RequireAuth';
import PokemonList from './components/PokemonList';
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import PokemonAdd from './pages/PokemonAdd';
import PokemonDetails from './pages/PokemonDetails';
import PokemonEdit from './pages/PokemonEdit';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Routes publiques */}
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="login" element={<Login />} />

        {/* il faut être connecté */}
        <Route element={<RequireAuth />}>
          <Route path="pokemons" element={<PokemonList />} />
          <Route path="pokemon/add" element={<PokemonAdd />} />
          <Route path="pokemon/edit/:id" element={<PokemonEdit />} />
          <Route path="pokemon/:id" element={<PokemonDetails />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
