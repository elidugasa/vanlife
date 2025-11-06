import React from "react";
import { Link } from "react-router-dom";

export default function VansHosts() {
    const [hostVans, setHostVans] = React.useState([]);
    
    React.useEffect(() => {
        fetch("/api/host/vans")
            .then(res => res.json())
            .then(data => {
                console.log("API Response:", data);
                // ✅ FIX 1: Change data.van to data.vans
                setHostVans(data.vans || []); // Added fallback to empty array
            })
            .catch(error => {
                console.error("Fetch error:", error);
                setHostVans([]); // Fallback on error
            });
    }, []);
    
    console.log(hostVans);

    const hostVansEls = hostVans.map(van => (
        <Link
            to={`/Hosts/vans/${van.id}`}
            key={van.id}
            className="host-van-link-wrapper"
        >
            <div className="host-van-single">
                <img src={van.imageUrl} alt={`Photo of ${van.name}`} />
                <div className="host-van-info">
                    <h3>{van.name}</h3>
                    <p>${van.price}/day</p>
                </div>
            </div>
        </Link>
    ));
    
    return(
        <div>   
            <h1>Your listed vans</h1>
            <section>
                <div className="host-vans-list">
                    {hostVans.length > 0 ? (
                      
                        hostVansEls
                    ) : (
                        <h2>Loading...</h2>  // Fixed spelling
                    )}
                </div>
            </section>
        </div>
    );
}