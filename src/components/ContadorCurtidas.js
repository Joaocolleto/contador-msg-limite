import { useState, useEffect } from "react";
import "./App.css"

function ContadorCurtidas() {
    const [contador, setContador] = useState(0);

    useEffect (()=>{
        if(contador >= 5){
            window.alert("Curtidas em Alta!");
        }
    },[contador]);

    const curtidas = () => {
        setContador(contador + 1);
    }

    return(
        <div>
            <h2>TikTok</h2>
            <p className="texto">Curtidas: {contador} </p>
            <button className="botao" onClick={curtidas}>Curte ai 👍</button>
        </div>
    )
}

export default ContadorCurtidas;