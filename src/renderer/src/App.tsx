import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';

import { Nacionalidade } from './pages/Nacionalidade';

export function App(){
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Nacionalidade/>} />        
      </Routes>
    </Router>
  )
}