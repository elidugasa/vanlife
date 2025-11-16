import React from "react";

import {useParams, Link, useLocation} from "react-router-dom"


export default function VanDetail(){
    const [van, setVan] = React.useState (null)
    const params = useParams()
    const location = useLocation()
    React.useEffect(() => {
        fetch(`/api/vans/${params.id}`)
        .then(res => res.json()) 
        .then(data =>{  console.log("Fetched data:", data)
             setVan(data.vans)})
    },[params.id])       
    const search = location.state?.search || ""   
    const type = location.state?.type || "all"                                                                                 
    return(
    <>
         <Link to={`..?${search}`}
            

               style={{margin:"2rem", display:"inline-block",alignContent:"start",justifyContent:"start" ,alignContent:"center"}}
        relative="path"> ⟵ Back to {type} vans </Link>
        <div className="van-Detail-Container">
          
            {van ? (
                <div className="van-detail">
                    <img src={van.imageUrl} />
                    <i className={`van-type ${van.type} selected`}>{van.type}</i>
                    <h2>{van.name}</h2>
                    <p className="van-price"><span>${van.price}</span>/day</p>
                    <p>{van.description}</p>
                    <button className="link-button">Rent this van</button>
                </div>
            ) : <h2>Loading...</h2>}
            
           
        </div>
        </>
    )
}