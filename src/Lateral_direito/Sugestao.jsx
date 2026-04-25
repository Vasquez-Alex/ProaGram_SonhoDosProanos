import { useState } from "react";
import { ListaSugestao } from "../data/data";

function ItemSugestao({ p }) {
    const [isfollow, setIsFollow] = useState(false);

    return (
        <div className="Amigo_Card">
            <div className="Header_Friends">
                <img src={p.perfil} alt="Perfil" />
            </div>
            <div className="Info_Friends">
                <strong>{p.Name_Sugestao}</strong>
                <span>{p.ID_Sugestao}</span>
            </div>
            <button onClick={() => setIsFollow(!isfollow)}>
                {isfollow ? "Seguindo" : "Seguir"}
            </button>
        </div>
    );
}

export default function Amigos() {
    return (
        <div className="Sugestions">
            {ListaSugestao.map((p) => (
                <ItemSugestao key={p.id} p={p} />
            ))}
        </div>
    );
}
