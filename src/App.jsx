import './App.css'
import { useEffect, useState } from 'react'  
import axios from "axios";
import Login from "./components/Login/Login";
import { BrowserRouter, Routes, Route } from 'react-router';
import Dashboard from './components/dashboard/Dashboard';
import Gestion from './components/gestion/Gestion';
import Transacciones from './components/transacciones/Transacciones';
import Prestamos from './components/prestamos/Prestamos';

function App() {
    return(
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />  
  <Route path="/dashboard" element={<Dashboard />}/>
  <Route path="/gestion" element={<Gestion />}/>
  <Route path="/transacciones" element={<Transacciones />}/>
  <Route path="/prestamos" element={<Prestamos />}/>
      </Routes>
      </BrowserRouter>
    )  

}

export default App
