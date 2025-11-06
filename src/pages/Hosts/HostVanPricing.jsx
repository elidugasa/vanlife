import React from "react"
import {useOutletContext} from "react-router-dom"


export default function HostVanPricing(){
    const {vansHostDetail} = useOutletContext();
    return(<>
        <p 
        style={
            {fontSize: "14px",
        lineHeight: "1.5",
        alignText: "center",
        textAlign: "end",
        marginTop: "10px",
        marginBottom: "10px",
        color: "#4d4d4d"

        }
        }
        >${vansHostDetail.price} per day</p>

 </>
    )
}