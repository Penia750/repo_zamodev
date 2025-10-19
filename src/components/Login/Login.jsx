import { useNavigate } from 'react-router';
import "./Login.css";
import { useState } from 'react';

function Login(){

    const navigate = useNavigate();

    const [campo, setCampo] = useState('');

    const validateUser = () => {
        alert("Hola, tu nombre es " + campo)
        if(campo == "Juan"){     
            navigate("/dashboard", { state:{ nombreUsuario: {campo} } })
        } else {
            alert("No tienes acceso")
        }
    }
    return (
        <div id = "contenedorLogin">
            <h1>Bienvenido al banco Estebanquito</h1>
            <input 
                type="text" 
                value={campo}
                onChange={(e) => setCampo(e.target.value)} 
                className="inputLogin" placeholder="Nombre Usuario"
            />
            <input type="text" className="inputLogin" placeholder="Contraseña"/>
            <button id = "buttonStyles" onClick={validateUser} >Iniciar Sesión</button>
        </div>
    )
} 
export default Login;