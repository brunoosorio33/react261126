
import { useState, useEffect } from "react";

export const StateEffectPanel = () => {
    // Estado del contador
    const [interactions, setInteractions] = useState<number>(0);

    // Estado del último registro
    const [lastRegistry, setRegistry] = useState<string>("Sin actividad aun");

    useEffect(() => {
        // Actualiza el título de la pestaña
        document.title = `Interacciones: ${interactions}`;

        return () => {
            document.title = "Laboratorio React + TS";
        };

    }, [interactions]);

    const handleAdd = () => {
        setInteractions((prev) => prev + 1);

        // Obtiene la hora actual
        const hour = new Date().toLocaleTimeString();

        setRegistry(`Ultima actualizacion a las ${hour}`);
    };

    const handleReset = () => {
        setInteractions(0);
        setRegistry("Contador Reiniciado");
    };

    return (
        <section className="rounded-xl border border-slate-700 bg-slate-800 p-6">

            <h2 className="mb-2 text-lg font-bold text-sky-400">
                Nivel 1: useState + useEffect
            </h2>

            <p className="mb-4 text-sm text-slate-300">
                Observa como cambia el titulo de la pestaña del navegador al modificar el estado.
            </p>

            <div className="flex flex-wrap items-center gap-4">

                <span className="rounded-lg bg-slate-900 font-mono text-xl font-bold text-white">
                    {interactions}
                </span>

                <button
                    onClick={handleAdd}
                    className="rounded-lg bg-sky-400 px-4 py-2 font-semibold text-slate-950 transition hover:bg-sky-400"
                >
                    + 1 Interaccion
                </button>

                <button
                    onClick={handleReset}
                    className="rounded-lg border border-slate-600 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-700"
                >
                    Reiniciar
                </button>

            </div>

            <p className="mt-3 text-xs text-slate-400">
                {lastRegistry}
            </p>

        </section>
    );
};
