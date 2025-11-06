import React from "react";  
import {Link, Outlet, NavLink} from "react-router-dom";



export default function HostsLayout(){
  function activeStyle({ isActive }) {
  return {
    fontWeight: isActive ? "bold" : "normal",
    color: isActive ? "#2563eb" : "#4D4D4D",
    position: "relative", // needed for ::after positioning
  };
}

    return(
      <> 
        <div className="Host-Laout-navbar">
      <NavLink 
       to="/Hosts"
       end
       style={activeStyle} className={({ isActive }) => (isActive ? "active" : "")}
       > Dashboard </NavLink>
      <NavLink style={activeStyle} className={({ isActive }) => (isActive ? "active" : "")}
       to="/Hosts/Review" > Review </NavLink>
      <NavLink  style={activeStyle} className={({ isActive }) => (isActive ? "active" : "")}
      to="/Hosts/Income" > Income</NavLink>
      <NavLink  style={activeStyle} className={({ isActive }) => (isActive ? "active" : "")}
      to="/Hosts/Vans" > Vans</NavLink>
        </div>
        <Outlet/>
         </>
    )
}