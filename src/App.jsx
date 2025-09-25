import React from 'react';
import 'react-router-dom'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Home } from './components/pages/home/Home';
import TiposBebidas from './components/pages/tipe/TiposBebidas';
import Contact from './components/pages/contact/Contact';

function App() {
  return (
    <Router>
    <>
     <Routes>
     <Route path="/" element={<Home />} />
     <Route path="/Inicio" element={<Home />} />
      <Route path="/Tiposdebebidas" element={<TiposBebidas />} />
      <Route path="/Contacto" element={<Contact />} />
     </Routes> 
    </>
    </Router>
   
  );
}

export default App;
