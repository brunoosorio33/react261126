import type { 
    InteractiveItem, 
    TecnologyItem } 
    from "../types/interactive.types";

// Datos iniciales para el ejemplo del clic
// Cada elemento conserva un estado para cada estado visual y una bandera "activo", que
// el componente cambia sin modificar este arreglo originial.

export const INITIAL_ITEMS_CLICKS: InteractiveItem[] = [
    {
        id:1,
        initialText: "Revisar Pull Request",
        activeText: "PR Aprobado",
        active: false
    },
    {
        id: 2,
        initialText: "Configurar Tailwind",
        activeText: "Estilos listos",
        active: false
    },
    {
        id: 3,
        initialText: "Desplegar en Vercel",
        activeText: "En produccion",
        active: false
    },
];


// Datos que la lista de hover solo presenta, no necesita estdo propio porque la interaccion de este ejemplo se resuelve con los estilos css:hover.
export const HOVER_TECNOLOGIES: TecnologyItem[]= [
    {
        id:1, name: "React 19", category: "Libreria UI"
    },
    {
        id:2, name: "Typescript", category: "Tipado Estatico"
    },
    {
        id:3,
        name: "Tailwind CSS",
        category: "Estilos utilitarios",
    },
]

export const ZOOM_STEPS: string[] = [
    "1. Definir interfaces en /types.",
    "2. Separar datos iniciales en /data.",
    "3. Crear componentes con responsabilidad unica.",
];