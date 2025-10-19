import {useNavigate, useLocation} from "react-router";
import { useEffect, useState } from "react";
import "./Gestion.css";

function Gestion(){

    const navigate = useNavigate();
    const location = useLocation();

    // initialize cuenta from location.state (if provided) or sessionStorage, otherwise default
    const defaultCuenta = {
        tipo: 'Ahorros',
        numero: '123456789',
        titular: 'Juan David Zamorano',
        fechaCreacion: '23/07/2022',
        saldo: 4977.435 // number — main currency value
    }

    const [cuenta, setCuenta] = useState(() => {
        try{
            if(location && location.state && location.state.cuenta) return location.state.cuenta;
            const raw = sessionStorage.getItem('cuenta');
            if(raw) return JSON.parse(raw);
        }catch(e){ /* ignore */ }
        return defaultCuenta;
    });

    // persist to sessionStorage whenever it changes
    useEffect(() => {
        try{ sessionStorage.setItem('cuenta', JSON.stringify(cuenta)); }catch(e){}
    }, [cuenta]);

    // if location carries updated cuenta, sync it
    useEffect(() => {
        if(location?.state?.cuenta){
            setCuenta(location.state.cuenta);
        }
    }, [location]);

    const goToTrans = () => {
        navigate('/transacciones', { state: { cuenta } });
    }

    return(
        <div id="contenedor_Gestion">
            <div className="gestion-card">
                <div className="gestion-main">
                    <h1 className="gestion-title">Bienvenido a la sección de Gestión de Cuentas</h1>
                    <p className="gestion-sub">Detalles y operaciones disponibles para la cuenta seleccionada.</p>

                    <div className="account-row">
                        <div>
                            <h3>Tipo de cuenta</h3>
                            <p className="muted-small">{cuenta.tipo}</p>
                        </div>
                        <div>
                            <h3>Número</h3>
                            <p className="muted-small">{cuenta.numero}</p>
                        </div>
                    </div>

                    <div className="account-row">
                        <div>
                            <h3>Titular</h3>
                            <p className="muted-small">{cuenta.titular}</p>
                        </div>
                        <div>
                            <h3>Fecha de creación</h3>
                            <p className="muted-small">{cuenta.fechaCreacion}</p>
                        </div>
                    </div>

                    <div className="account-row">
                        <div>
                            <h3>Saldo</h3>
                            <p className="balance">$ {Number(cuenta.saldo).toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</p>
                        </div>
                        <div>
                            <button className="cta" onClick={goToTrans}>Ir a Transacciones</button>
                        </div>
                    </div>
                </div>

                <aside className="gestion-side">
                    <h3>Acciones</h3>
                    <button className="cta" onClick={() => navigate(-1)}>Volver</button>
                    <div style={{height: '8px'}} />
                    <button className="cta" onClick={() => alert('Descargando extracto (demo)')}>Descargar extracto</button>
                    <div style={{flex: 1}} />
                    <p className="muted-small">Si necesitas asistencia, contacta al soporte.</p>
                </aside>
            </div>
        </div>
    )
}

export default Gestion;