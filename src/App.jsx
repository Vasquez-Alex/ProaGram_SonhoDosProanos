import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// O erro está no "L" e "P" maiúsculos nos caminhos. Mude para:
import Lateral_esquerda from './Lateral_esquerda/Lateral_esquerda'
import Principal from './Principal/Principal' // Verifique se o arquivo Principal.jsx também começa com P maiúsculo
import LateralDireito from './Lateral_direito/Lateral_direito'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="App">
      <Lateral_esquerda />
    
      <Principal />

      <LateralDireito />

    </div>
 
    </>
  )
}

export default App
