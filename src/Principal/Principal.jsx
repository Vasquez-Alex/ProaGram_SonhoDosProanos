import '../Principal/principal.css'
import post_generico from '../assets/post_generico.jpg'
import moca from '../assets/moca.jpg'
import POST from './POST'
import Story from './Story'
import ListStory from './ListStory'
import { ListaUsers } from '../data/data'

import { FaHeart, FaRegHeart } from "react-icons/fa6";
import { IoIosHeart } from "react-icons/io";
import { FaRegComment } from "react-icons/fa6";
import { BiRepost } from "react-icons/bi";
import { TbLocationShare } from "react-icons/tb";
import { MdSaveAlt } from "react-icons/md";




export default function Principal() {
    return(
        <div className='Principal'>
          <ListStory />
          <div className='Feed'>
            {ListaUsers.map((aluno) => (
              <POST 
                key={aluno.id}
                nome={aluno.nome}
                perfil={aluno.perfil}
                imagem={aluno.publi}
                texto={aluno.legenda}
                time={aluno.time}
                likes={aluno.likes}
              />
            ))}
              
            
            
          </div>
        </div>
    );
}