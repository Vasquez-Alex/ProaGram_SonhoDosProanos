export default function ListItem(props) {
    return (
        <li className="container-item">
            <button className="botao-item">
                {props.icone} 
                <span className="menu">{props.texto}</span>
            </button>
        </li>
    )
}
