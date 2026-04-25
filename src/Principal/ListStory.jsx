import { useState } from "react";
import Story from "./Story";
import { ListaUsers } from "../data/data";
/*import moca from '../assets/moca.jpg'
import kamai from '../../public/video_kamai.mp4'*/

export default function ListStory() {
    const [videoAtivo, setVideoAtivo] = useState(null);

    return (
        <div className="Geral">
            <div className="Linha_Storys">
                {ListaUsers.map((s) => (
                    <Story 
                        key={s.id}
                        nome={s.nome}
                        perfil={s.perfil}
                        UrlVideo={s.video}
                        aoClicar={setVideoAtivo}
                    />
                )

            )}
            </div>
            {videoAtivo && (
                <div className="Tocando_Story" onClick={() => setVideoAtivo(null)}>

                    <button onClick={() => setVideoAtivo(null)}>
                        X
                    </button>

                    <video 
                        src={videoAtivo}
                        autoPlay
                        controls
                        className="FullScreen_Video"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </div>
    )
}