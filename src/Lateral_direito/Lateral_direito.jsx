import './Lateral_direito.css'
import moca from '../assets/moca.jpg'
import Sugestao from './sugestao';
import Mensagem from './Mensagem';
import alex from '../../public/Alunos_Proa/Alex/ALEXANDER_VASQUEZ.jpg';

export default function LateralDireito() {
    return(
        <div className='LateralDireita'>    
            <div className='Perfil_User'>
                <img src={alex} alt="Perfil" />
                <strong>Alexander Vasquez</strong>
                <span>@Alexander_Vasquez_Dev</span> 

                <div className='Perfil_Stats'>
                    <div className='Item_Stats'>
                        <span className='Stats_Number'> 140</span>
                        <span className='Stats_Label'>Posts</span>
                    </div> 

                    <div className='Stats_Dividir'></div>

                    <div className='Item_Stats'>
                        <span className='Stats_Number'> 1.2K</span>
                        <span className='Stats_Label'>Followers</span>
                    </div>

                    <div className='Stats_Dividir'></div>

                    <div className='Item_Stats'>
                        <span className='Stats_Number'> 500</span>
                        <span className='Stats_Label'>Following</span>
                    </div>
                </div>
            </div>


            <div className='List_Friends'>
                <Sugestao 
                />
            </div>

            
            <div className='Menssege'>
                <Mensagem />
            </div>
                
        </div>
    );
}