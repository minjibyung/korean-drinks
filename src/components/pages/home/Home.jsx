import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import './home.css';

export const Home = () => {

  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const isActiveRoute = (route) => {
    return location.pathname === route;
  };

    return (
        <>
<div style={{
   height: "100vh",
    backgroundImage: "url('https://res.cloudinary.com/dhypxlezc/image/upload/v1758599830/korean%20drinks/image_nu5knn.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
}}>
        
          <h1 className="title">BEBIDAS COREANAS</h1>
                  
                   <div className="container2">
            <ul>
              <li>
                <Link
                  className={`links ${isActiveRoute("/Inicio") ? "active" : ""
                    }`}
                  to="/Inicio"
                >
                  INICIO
                </Link>
              </li>
              <li>
                <Link
                  className={`links ${isActiveRoute("/Tiposdebebidas") ? "active" : ""
                    }`}
                  to="/Tiposdebebidas"
                >
                  TIPOS
                </Link>
              </li>
            
              <li>
                <Link
                  className={`links ${isActiveRoute("/Contacto") ? "active" : ""
                    }`}
                  to="/Contacto"
                >
                  CONTACTO
                </Link>
              </li>
              </ul>
              
              </div>
 
              <div className="button-more">
              <button>VER MAS</button>
              </div>
              </div>
</>
    );
};