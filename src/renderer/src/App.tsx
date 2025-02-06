import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { Menu } from './pages/Menu';
import { Nacionalidade } from './pages/Nacionalidade';

export function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Nacionalidade />} />
        <Route path="/Menu" element={<Menu />} />
      </Routes>
    </Router>
  )
}