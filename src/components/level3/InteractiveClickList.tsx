import { useState } from "react";
import { INITIAL_ITEMS_CLICKS } from "../../data/mockLists";
import type { InteractiveItem } from "../../types/interactive.types";

// Demostrar una actualizacion inmutable de una coleccion de estado.
// Al hacer clic en una fila, solo se invirte en el campo activo del elemento cuyo id coincide con las demas filas conservando su valor.

export const InteractiveClickList = () => {
    const [items, setItems] = useState<InteractiveItem[]>(INITIAL_ITEMS_CLICKS);
    const handleToggleItem = (id:number) => {
        setItems((prevItems) =>
        prevItems.map((item) =>
        item.id === id ? {... item, active: !item.active } : item,)
        
    return (
        <div>
            <h1>Hola mundo</h1>
        </div>
    );
};