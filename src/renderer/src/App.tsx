import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { Iniciar } from './pages/Iniciar';
import { Menu } from './pages/Menu';
import { Nacionalidade } from './pages/Nacionalidade';

export function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Nacionalidade />} />
        <Route path="/Menu" element={<Menu />} />
        <Route path="/Iniciar" element={<Iniciar />} />
      </Routes>
    </Router>
  )
}