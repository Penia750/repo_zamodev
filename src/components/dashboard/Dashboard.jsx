import { useLocation, useNavigate } from "react-router";
import "./Dashboard.css";

function Dashboard(){

    const navigate = useNavigate();

    const location = useLocation();

    const Go_To_Gestion = () => {
        alert("Accediendo a la sección de Gestión de Cuentas")
        navigate("/gestion");
    }

    const Go_To_Transacciones = () => {
        alert("Accediendo a la sección de Transacciones")
        navigate("/transacciones");
    }   

    const Go_To_Solicitudes = () => {
        alert("Accediendo a la sección de Solicitudes de Préstamos")
        navigate("/prestamos");
    }
    
    const Go_To_Reportes = () => {
        alert("Accediendo a la sección de Reportes")
    }

    const Go_to_Inicio = () => {
        alert("Cerrando Sesión")
        navigate("/");
    }

    const {nombreUsuario} = location.state;    

    return(
        <div id = "contenedor_Dashboard">
        <div id = "bienvenida">
           <h1>Bienvenido al Estebanquito, {nombreUsuario.campo} </h1> 
        </div>
            <div className = "container_hijo">
            <h2>Gestión de Cuentas: Detalles de Cuentas</h2>
            <button id = "buttonStyles2" onClick={Go_To_Gestion}>Acceder</button>
            </div>
            <div className = "container_hijo">
                <h2>Transacciones: Retiros, Depósitos...</h2>
                <button id = "buttonStyles2" onClick={Go_To_Transacciones}>Acceder</button>
            </div>
            <div className = "container_hijo">
                <h2>Solicitudes de Préstamos</h2>
                <button id = "buttonStyles2" onClick={Go_To_Solicitudes}>Acceder</button>
            </div>
            <div className = "container_hijo">
                <h2>Reportes Financieros: Ingresos, Egresos, Deudas...</h2>
                <button id = "buttonStyles2" onClick={Go_To_Reportes}>Acceder</button>
            </div>
            <div id = "despedida">
                <h3>Gracias por confiar en nosotros</h3>
                <button id = "buttonStyles2" onClick={Go_to_Inicio}>Cerrar Sesión</button>
            </div>
        </div> 
    );
}
export default Dashboard;