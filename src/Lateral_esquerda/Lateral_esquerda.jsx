import './lateral_esquerda.css'
import ListItem from './ListItem'

import insta_logo from '../assets/instagram_logo.png'

import { FaInstagram } from 'react-icons/fa';

import { FaHome } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { MdExplore } from "react-icons/md";
import { FaPhotoVideo } from "react-icons/fa";
import { FaRegPlusSquare } from "react-icons/fa";





export default function Lateral_esquerda() {
  return (
    <div className='LateralEsquerda'>
      <div className='topo_logo'>
        <img src={insta_logo} alt="logo do instagram" className='logoInstagram' />
        <span>Instagram</span>
      </div>

        <ul>
          <ListItem icone={<FaHome size={20} color='#336699'/>} texto="Home" />
          <ListItem icone={<FaSearch size={20} color='#336699'/>} texto="Search" />
          <ListItem icone={<MdExplore size={20} color='#336699' />} texto="Explore" />
          <ListItem icone={<FaPhotoVideo size={20} color='#336699'></FaPhotoVideo>} texto="Reels" />
        </ul>

        <div className='header_baixo'>
          <button className='botao-item'>
            <FaRegPlusSquare size={40} color='#336699'/>
            <span>Create</span>
          </button>
        </div>
    </div>
  );
}