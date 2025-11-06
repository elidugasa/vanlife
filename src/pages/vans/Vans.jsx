
import { useState, useEffect } from "react"
 import { Link } from "react-router-dom"

export default function Vans(){
    const [vans, setVans] = useState([])
    useEffect(() => {
        fetch("/api/vans")
        .then(res => res.json())
        .then(data => setVans(data.vans))
    }, [])
    



    return(
        <div>
            <h1>Explore our van options</h1>
            <div className="vans-list">
                {vans.map(van => (
                    <div key={van.id} className="van-tile">
                        <Link to={`/vans/${van.id}`}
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