import { StateEffectPanel } from "./components/level1/StateEffectPanel"
import { ChameleonButton } from "./components/level2/ChameleonButton"
import { InteractiveSquare } from "./components/level2/InteractiveSquare"
import { InteractiveClickList } from "./components/level3/InteractiveClickList"
import { ScaleHoverList } from "./components/level3/ScaleHoverList"
import { ZoomButtonList } from "./components/level3/ZoomButtonList"

export function App() {

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
    <div className="mx-aut max-w-5xl space-y-8">
      <header>
        <h1 className="text-3xl font-extrabold text-white">
          Laboratorio: Hooks y Eventos en React + TS
        </h1>
        <p className="mt-1 text-slate-400">
          Arquitectura Clean Code dividida en tipos, datos y componentes por nivel
        </p>
      </header>
      {/* Nivel 1: Sincroniza el estado de react con el titulo del navegador.*/}
    <StateEffectPanel />
    {/* Nivel 2: Ejemeplos de estado local y eventos del punteo*/}
    <section className="grid gap-6 md:grid-cols-2">
      <ChameleonButton />
      <InteractiveSquare />
      <InteractiveClickList />
      <ScaleHoverList />
      <ZoomButtonList />
    </section>
    </div>
    </main>
  )
}

export default App
