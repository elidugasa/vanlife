import React from "react";
import { Link, useParams, Outlet, NavLink } from "react-router-dom";



export default function HostVansDetail(){
    const [vansHostDetail, setVansHostDetail] = React.useState ();
    const params = useParams();

    const stylActive = {
        fontWeight: "bold",
        textDecoration: "underline",
        color: "#161616"
    };
    React.useEffect(() => {
        fetch(`/api/host/vans/${params.id}`)
        .then(res => res.json())
        .then(data => setVansHostDetail(data.vans))
    }, []);

    
    if(!vansHostDetail){
        return <h2>Loading...</h2>
    }
    return( <> 
        <Link to=".."
        relative="path"> Back to all vans </Link>
        <div className="host-van-detail-layout-container">
            <div className="host-van-detail">
            <img src={vansHostDetail.imageUrl} alt="" />
            <div className="host-van-detail-info">
            <h2>{vansHostDetail.name}</h2>
           
            <p>${vansHostDetail.price} per day</p>
            <p>${vansHostDetail.type} </p>
            </div>
            </div>
            <div className="host-van-detail-nav">
            
            <NavLink to="." end
            style={({isActive}) => isActive ? stylActive : undefined}>Info</NavLink>
         
            <NavLink style={({isActive}) => isActive ? stylActive : undefined}
            to="photo">Photo </NavLink>
               <NavLink style={({isActive}) => isActive ? stylActive : undefined}
                to="pricing">Pricing</NavLink>
            </div>
            <Outlet context={{vansHostDetail}}/>
               </div>
               
                </>
    )
}