import { useLocation, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import "./transacciones.css";

export default function Transacciones() {
    const location = useLocation();

    const [cuenta, setCuenta] = useState(() => {
        try {
            if (location?.state?.cuenta) return location.state.cuenta;
            const raw = sessionStorage.getItem("cuenta");
            if (raw) return JSON.parse(raw);
        } catch (e) {
            console.error(e);
        }
        return { tipo: "Ahorros", numero: "", titular: "", fechaCreacion: "", saldo: 0 };
    });

    useEffect(() => {
        sessionStorage.setItem("cuenta", JSON.stringify(cuenta));
    }, [cuenta]);

    const updateSaldo = (delta) => {
        setCuenta((prev) => {
            const next = { ...prev, saldo: Number(prev.saldo) + Number(delta) };
            try {
                sessionStorage.setItem("cuenta", JSON.stringify(next));
                globalThis.history.replaceState({ cuenta: next }, "");
            } catch (err) {
                console.error("Error updating history/state", err);
            }
            return next;
        });
    };

    const parseAmount = (raw) => {
        if (!raw) return 0;
        const cleaned = String(raw).replaceAll(/[^0-9.-]+/g, "");
        return Number.parseFloat(cleaned) || 0;
    };

    const handleTransfer = () => {
        const dest = prompt("Indica el número de cuenta destino:");
        if (!dest) return alert("Transferencia cancelada");
        const amountRaw = prompt("Indica la cantidad a transferir:");
        if (!amountRaw) return alert("Transferencia cancelada");
        const amount = parseAmount(amountRaw);
        if (amount <= 0) return alert("Cantidad inválida");
        if (amount > cuenta.saldo) return alert("Saldo insuficiente para la transferencia");
        updateSaldo(-amount);
        alert(`Transferencia simulada: $ ${amount.toFixed(2)} enviada a la cuenta ${dest}`);
    };

    const handleDeposit = () => {
        const method = prompt(
            "¿Cómo recibirás el dinero? (ej: efectivo, transferencia, cheque)"
        );
        if (!method) return alert("Depósito cancelado");
        const amountRaw = prompt("Indica la cantidad a depositar:");
        if (!amountRaw) return alert("Depósito cancelado");
        const amount = parseAmount(amountRaw);
        if (amount <= 0) return alert("Cantidad inválida");
        updateSaldo(amount);
        alert(`Depósito simulado: $ ${amount.toFixed(2)} mediante ${method}`);
    };

    const handleWithdraw = () => {
        const amountRaw = prompt("Indica la cantidad a retirar:");
        if (!amountRaw) return alert("Retiro cancelado");
        const amount = parseAmount(amountRaw);
        if (amount <= 0) return alert("Cantidad inválida");
        if (amount > cuenta.saldo) return alert("Saldo insuficiente para el retiro");
        const code = Math.random().toString(36).substring(2, 8).toUpperCase();
        updateSaldo(-amount);
        alert(`Retiro simulado: $ ${amount.toFixed(2)}\nCódigo para cajero: ${code}`);
    };

    const navigate = useNavigate();

    const goBack = () => {
        navigate(-1);
    };

    return (
        <div className="transacciones-page">
            <div className="transacciones-card">
                <h1 className="tx-title">Transacciones</h1>
                <p className="tx-sub">Operaciones rápidas: transferir, depositar o retirar (simulación).</p>

                <div className="tx-disponible">
                    <span className="tx-label">Disponible</span>
                    <span className="tx-amount">
                        $ {Number(cuenta.saldo).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                </div>

                <div className="tx-actions">
                    <button className="tx-btn" onClick={goBack}>
                        Volver
                    </button>
                    <button className="tx-btn" onClick={handleTransfer}>
                        Transferir
                    </button>
                    <button className="tx-btn" onClick={handleDeposit}>
                        Depositar
                    </button>
                    <button className="tx-btn" onClick={handleWithdraw}>
                        Solicitar Retiro
                    </button>
                </div>
            </div>
        </div>
    );
}