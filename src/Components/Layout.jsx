import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import "./Layout.css";


export default function Layout() {
    return(
    <div className="site-wrapper">
       <Header/>
        <main className="main-content">
            <Outlet />
        </main>
        <Footer/>
    </div>
    )}