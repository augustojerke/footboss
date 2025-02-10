import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { Iniciar } from './pages/Iniciar';
import { LoadingIniciar } from './pages/LoadingIniciar';
import { Menu } from './pages/Menu';
import { Nacionalidade } from './pages/Nacionalidade';

export function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Nacionalidade />} />
        <Route path="/Menu" element={<Menu />} />
        <Route path="/Iniciar" element={<Iniciar />} />
        <Route path="/LoadingIniciar" element={<LoadingIniciar />} />
      </Routes>
    </Router>
  )
}