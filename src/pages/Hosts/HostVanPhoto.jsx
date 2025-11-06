import React from "react";
import {useOutletContext} from "react-router-dom"
export default function HostVanPhoto(){
       const {vansHostDetail} = useOutletContext();
    return(
    <>
    <img 
    style={
        {
            height:"90px",
            width :"95px",
            margin :"10px",
      
            display:"block",

            alignSelf:"center"
            
            

        }
    }
    src={vansHostDetail.imageUrl} alt="" />
    </>

    )
    
}