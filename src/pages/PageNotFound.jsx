import React from "react";
import { Link } from "react-router-dom";

export default function PageNotFound(){
    return(
        <div style={{textAlign:"center", marginTop:"5rem"}}>
            <h1 >404 - Page Not Found</h1>  
            <p>The page you are looking for does not exist.</p>
            <Link to="/" style={{color:"#FF8C38", textDecoration:"underline"}}>Go back to Home</Link>
        </div>
    )
}