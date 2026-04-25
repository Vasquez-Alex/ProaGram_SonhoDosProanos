import { useState } from "react";
import { FaComment, FaPaperPlane } from "react-icons/fa"; 
import oracle from '/Oracle.jpg'
export default function Mensagem() {
    const [aberto, setAberto] = useState(false);
    const [texto, setTexto] = useState("");
    const [mensagens, setMensagens] = useState([
        { id: 1, msg: "Olá, parabéns pela contratação! Seja bem vindo a familia.", souEu: false }
    ]);

    const enviarMsg = () => {
        if (texto.trim()) {
            setMensagens([...mensagens, { id: Date.now(), msg: texto, souEu: true }]);
            setTexto("");
        }
    };

    return (
        <div className="Containt_msg">
            {aberto && (
                <div className="janela">
                    <div className="header_msg">
                        <div className="user_info">
                            <img src={oracle} alt="Avatar" />
                            <div>
                                <strong>Oracle Brasil ✔</strong>
                                <p>Online agora</p>
                            </div>
                        </div>
                        <button className="btn_close" onClick={() => setAberto(false)}>✕</button>
                    </div>

                    <div className="Body_msg">
                        {mensagens.map((m) => (
                            <div key={m.id} className={`bubble ${m.souEu ? "me" : "him"}`}>
                                {m.msg}
                            </div>
                        ))}
                    </div>

                    <div className="input_area">
                        <input 
                            type="text" 
                            placeholder="Digite uma mensagem..." 
                            value={texto}
                            onChange={(e) => setTexto(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && enviarMsg()}
                        />
                        <button onClick={enviarMsg}><FaPaperPlane /></button>
                    </div>
                </div>
            )}

            <button className="btn_msg" onClick={() => setAberto(!aberto)}>
                <FaComment size={25} />
            </button>
        </div>
    );
}
