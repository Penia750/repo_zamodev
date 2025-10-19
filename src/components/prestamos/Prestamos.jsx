import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import "./Prestamos.css";

export default function Prestamos() {
    const navigate = useNavigate();
    const [prestamos, setPrestamos] = useState([]);

    useEffect(() => {
        try {
            const raw = sessionStorage.getItem("prestamos");
            if (raw) setPrestamos(JSON.parse(raw));
        } catch (err) {
            console.error("Error leyendo préstamos desde sessionStorage", err);
        }
    }, []);

    const savePrestamos = (next) => {
        setPrestamos(next);
        try {
            sessionStorage.setItem("prestamos", JSON.stringify(next));
        } catch (err) {
            console.error("Error guardando préstamos", err);
        }
    };

    const calcInterestRate = (months) => {
        // Regla simple: a más meses, mayor porcentaje. Definida en tramos para claridad.
        if (months <= 6) return 3; // 3%
        if (months <= 12) return 6; // 6%
        if (months <= 24) return 12; // 12%
        if (months <= 36) return 18; // 18%
        return 24; // >36 -> 24%
    };

    const parseNumber = (raw) => {
        if (!raw) return 0;
        const cleaned = String(raw).replaceAll(/[^0-9.-]+/g, "");
        return Number.parseFloat(cleaned) || 0;
    };

    const solicitarPrestamo = () => {
        const ingresosRaw = prompt("¿Cuáles son sus ingresos mensuales? (importe en números)");
        const ingresos = parseNumber(ingresosRaw);
        if (!ingresos || ingresos <= 0) return alert("Ingresos inválidos o cancelado");

        const maxAprobado = ingresos * 0.3; // 30% de los ingresos mensuales
        alert(`Según sus ingresos, el monto máximo aprobado es $ ${maxAprobado.toFixed(2)} (30% de sus ingresos)`);

        const montoRaw = prompt(`¿Cuánto desea solicitar? (máximo $ ${maxAprobado.toFixed(2)})`);
        const monto = parseNumber(montoRaw);
        if (!monto || monto <= 0) return alert("Monto inválido o cancelado");
        if (monto > maxAprobado) return alert(`El monto supera el máximo aprobado de $ ${maxAprobado.toFixed(2)}. Solicitud cancelada.`);

        const mesesRaw = prompt("¿En cuántas cuotas mensuales desea pagar? (número de meses)");
        const meses = Math.max(1, Math.floor(parseNumber(mesesRaw) || 0));
        if (!meses || meses <= 0) return alert("Número de cuotas inválido o cancelado");

        const tasa = calcInterestRate(meses);
        const interes = monto * (tasa / 100);
        const totalAdeudado = monto + interes;
        const cuotaMensual = totalAdeudado / meses;

        const nuevoPrestamo = {
            id: Date.now(),
            monto: Number(monto),
            meses,
            tasa,
            interes: Number(interes.toFixed(2)),
            totalAdeudado: Number(totalAdeudado.toFixed(2)),
            cuotaMensual: Number(cuotaMensual.toFixed(2)),
            creadoEn: new Date().toISOString(),
            estado: "activo",
        };

        const next = [nuevoPrestamo, ...prestamos];
        savePrestamos(next);

        alert(`Resumen:\n- Monto solicitado: $ ${nuevoPrestamo.monto.toFixed(2)}\n- Plazo: ${meses} meses\n- Tasa de interés aplicada: ${tasa}%\n- Total a pagar (capital + intereses): $ ${nuevoPrestamo.totalAdeudado.toFixed(2)}\n- Cuota mensual aproximada: $ ${nuevoPrestamo.cuotaMensual.toFixed(2)}`);
    };

    const goBack = () => navigate(-1);
    
    return (
        <div className="prestamos-page">
            <div className="prestamos-card">
                <h1 className="prestamos-title">Préstamos</h1>
                <p className="prestamos-sub">Solicite un préstamo estimado en base a sus ingresos mensuales. Simulación rápida.</p>

                <div className="prestamos-actions">
                    <button className="prestamo-btn" onClick={solicitarPrestamo}>Solicitar préstamo</button>
                    <button className="prestamo-btn" onClick={goBack}>Volver</button>
                </div>

                <section className="prestamos-list">
                    <h2>Préstamos pendientes</h2>
                    {prestamos.length === 0 ? (
                        <div className="no-prestamos">No hay préstamos pendientes.</div>
                    ) : (
                        <ul>
                            {prestamos.map((p) => (
                                <li key={p.id} className="prestamo-item">
                                    <div className="prestamo-summary">
                                        <div><strong>Monto:</strong> $ {p.monto.toFixed(2)}</div>
                                        <div><strong>Plazo:</strong> {p.meses} meses</div>
                                        <div><strong>Tasa:</strong> {p.tasa}%</div>
                                    </div>
                                    <div className="prestamo-detail">
                                        <div><strong>Interés total:</strong> $ {p.interes.toFixed(2)}</div>
                                        <div><strong>Total adeudado:</strong> $ {p.totalAdeudado.toFixed(2)}</div>
                                        <div><strong>Cuota mensual:</strong> $ {p.cuotaMensual.toFixed(2)}</div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </div>
    );
}
