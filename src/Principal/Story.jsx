import { useState } from "react";

export default function Story(props){
    return(
        <button className="Story_content" onClick={() => props.aoClicar(props.UrlVideo)}>
            <img className="Viu_Story" src={props.perfil} alt="Perfil de um story" />
            <span>{props.nome}</span>
        </button>
    )
}