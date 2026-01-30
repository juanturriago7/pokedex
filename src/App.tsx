import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Route,Routes } from 'react-router-dom';
import Listado from './pages/Listado';

import './App.css';

function App() {
  return (
    //Creamos ruta para poder llamar nuestro Listado.tsx
    <Router>
      <div>
        <Routes>
          <Route path='/' element={ <Listado/> } />
        </Routes>
      </div>
    </Router>


  );
}

export default App;
