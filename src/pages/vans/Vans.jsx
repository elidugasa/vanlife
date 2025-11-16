
import { useState, useEffect } from "react"
 import { Link, useSearchParams } from "react-router-dom"
 import { getVans } from "../../api/Api.js"

export default function Vans(){
    const[searchParams, setSearchParams] = useSearchParams()
    const [vans, setVans] = useState([])
    const [loading, setLoading] = useState (false)
    const [error, setError] = useState (null)
    const typeFilter = searchParams.get("type")
    

    useEffect(() => {
        setLoading(true)
       async function fetchVans(){
        try{
        const vansData = await getVans()
        setVans(vansData)
        } catch(err){
            setError(err)
            console.error("Error fetching vans data:", err)
        }
        finally{

        setLoading (false)
    }
       }
       fetchVans()
    }, [])
    const displayvans = typeFilter? vans.filter(van =>van.type ===typeFilter): vans
console.log(displayvans)
   
function handleFilterChange(key, value){
setSearchParams(prevParams => {
    if(value === null){
        prevParams.delete(key)
    }
    else{
        prevParams.set(key, value)
    }
    return prevParams
})
}
if(loading){
    return <h1 aria-label="polite">Loading...</h1>
}

if(error){
    return(
        <div>
            <h1 aria-label="assertive">Sorry, an error occurred:</h1>
            <p>{error.message}</p>
        </div>
    )
}
    return(
        <div>
            <h1 className="vans-title">Explore our van options</h1>
            <div className="van-list-filter-buttons">
                <button onClick={() => handleFilterChange("type", "simple")}className={`van-type simple ${typeFilter === "simple" ? "selected" : ""}`}>simple</button>
                <button  onClick={() => handleFilterChange("type", "luxury")} className={`van-type luxury ${typeFilter === "luxury" ? "selected" : ""}`}>luxury</button>
                <button  onClick={() => handleFilterChange("type", "rugged")} className={`van-type rugged ${typeFilter === "rugged" ? "selected" : ""}`}>rugged</button>
               {typeFilter?( <button onClick={() =>handleFilterChange("type", null)}className="van-type clear">Clear filter</button>): null}
            </div>
            <div className="vans-list">
                {displayvans.map(van => (
                    <div key={van.id} className="van-tile">
                        <Link to={van.id} state={{search:searchParams.toString(), type: typeFilter}}
                        aria-label={`View details about ${van.name} priced at $${van.price} per day`}
                        >
                        <img src={van.imageUrl} />
                        <div className="van-info">
                        <h2>{van.name}</h2>
                        <p>${van.price}/day</p>
                        </div>
                        <i className={`van-type ${van.type} selected`}>{van.type}</i>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}