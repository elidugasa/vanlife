import React from "react";
import {useOutletContext} from "react-router-dom"
export default function HostVanInfo(){
     const {vansHostDetail} = useOutletContext();
    
    return(<>   
      
    
    <p  style={
        {fontSize: "10px",
    lineHeight: "1.5",
    alignText: "center",
    textAlign: "start",
    marginTop: "10px",
    
    color: "#4d4d4d"

    }}>name:{vansHostDetail.name}</p>
    <p style={
        {fontSize: "10px",
    lineHeight: "1.5",
    alignText: "center",
    textAlign: "start",
   
    marginBottom: "10px",
    color: "#4d4d4d"

    }}>type:{vansHostDetail.type} </p>
    <p  style={
        {fontSize: "10px",
    lineHeight: "1.5",
    alignText: "center",
    textAlign: "start",
    
    marginBottom: "10px",
    color: "#4d4d4d"

    }}>visibility:public </p>
    <p style={
        {fontSize: "10px",
    lineHeight: "1.5",
    alignText: "center",
    textAlign: "start",

    marginBottom: "10px",
    color: "#4d4d4d"

    }}


    > Description:{vansHostDetail.description}</p>


        </>
    )
}