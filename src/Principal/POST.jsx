import { useState } from "react";

import { FaHeart, FaRegHeart } from "react-icons/fa6";
import { IoIosHeart } from "react-icons/io";
import { FaRegComment } from "react-icons/fa6";
import { BiRepost } from "react-icons/bi";
import { TbLocationShare } from "react-icons/tb";
import { MdSaveAlt } from "react-icons/md";

export default function POST(props){
    const [likes, setLikes] = useState(props.likes);
    const [isLiked, setIsLiked] = useState(false);

    const handleLike = () => {
        if (isLiked) {
            setLikes(likes - 1);
            setIsLiked(false);        
        } else {
            setLikes(likes + 1);
            setIsLiked(true);
        }
    };


    return(
        <div className="Post">
            <div className="Post_header">
                <img src={props.perfil} alt="Foto de perfil do usuário" />
                <strong>{props.nome} </strong>
                <span className='Time'>{props.time} atrás</span>
            </div>
            <div className="Post_body">
                <img src={props.imagem} alt="Postagem do user" />
            </div>
            <div className="Post_footer">
                <button onClick={handleLike}>
                    {isLiked ? <IoIosHeart size={40} color="#000" /> : <FaRegHeart size={40} color="#000000"/>}
                    <span className='Post_Valor_Icons'>{likes}</span>
                </button>
                <button>
                    <FaRegComment size={40} color="#000000"/>
                    <span className="Post_Valor_Icons">0</span>
                </button>
                <button>
                    <BiRepost  size={40} color="#000000"/>
                    <span className="Post_Valor_Icons">0</span>
                </button>
                <button>
                    <TbLocationShare  size={40} color="#000000"/>
                    <span className="Post_Valor_Icons">0</span>
                </button>
                <button>
                    <MdSaveAlt  size={40} color="#000000" />
                    <span className="Post_Valor_Icons">0</span>
                </button>
            </div>
            <div className='Post_Texto'>
                <span><strong> {props.nome} </strong> <span className="texto">{props.texto}</span></span>
            </div>
        </div>
    )
}