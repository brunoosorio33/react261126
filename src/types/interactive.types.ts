// Forma de un elemento ne la lista que cambia al hacer clic
// id permite indentificarlo de manera estable.
// Los textos y "activo" determnan que contenido debe renderizar o mostrar en la interfaz.


export interface InteractiveItem {
    id: number;
    initialText: string;
    activeText: string;
    active: boolean;
}

// Forma de cada tecnologia mostrada en una lista

export interface TecnologyItem {
    id: number;
    name: string;
    category: string;
}