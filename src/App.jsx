import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Nav from './components/Nav';
import StockView from './components/StockView';
import Login from './components/Login';
import AddProduct from './components/AddProduct';

function App() {
  const [role, setRole] = useState(null);

  const handleLogin = (userRole) => {
    setRole(userRole);
    sessionStorage.setItem("role", userRole)
  }

  const handleLogout = () => {
    setRole("");
    sessionStorage.removeItem("role")
  }

  return (
    <div>
      {role && <Nav role={role} onLogout={handleLogout} />}
      <Routes>
        <Route path='/' element={role ? (<Navigate to="/stock" />) : (<Login onLogin={handleLogin} />)} />
        <Route path='/stock' element={role ? (<StockView onLogout={handleLogout} role={role} />) : (<Navigate to="/" />)} />
        <Route path='/addProd' element={role ? (<AddProduct  role={role} />) : (<Navigate to="/" />)} />
      </Routes>
      </div>
  );
}

export default App;
