import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Layout.css';
export default function Header() {
    function activeStyle({ isActive }) {
        return {
            fontWeight: isActive ? "bold" : "normal",
            textDecoration: isActive ? "underline" : "none",
            color: isActive ? "#161616" : "#4D4D4D"
        };
    }

    return ( <header>
       <NavLink 
         style={activeStyle}

       to="/">#VANLIFE</NavLink>
      <nav>

       <NavLink 
            style={activeStyle}
       to ="/Hosts">Hosts</NavLink>
        <NavLink
            style={activeStyle}
         to="/about">About</NavLink>
        <NavLink
            style={activeStyle}
         to="/Vans">Vans</NavLink>
        
        </nav>
    </header> );
}



