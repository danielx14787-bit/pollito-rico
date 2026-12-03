import { Home, Flame } from 'lucide-react';

const PASOS = [
  { numero: 1, etiqueta: 'Menú' },
  { numero: 2, etiqueta: 'Pedido' },
  { numero: 3, etiqueta: 'Confirmación' },
];

const HeaderStepper = ({ pasoActual, modoConsumo, alVolverInicio }) => {
  return (
    <header className="sticky top-0 z-30 bg-gradient-to-r from-red-700 via-red-600 to-red-700 text-white shadow-lg">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-red-600 shadow-md">
            <Flame className="h-7 w-7 fill-amber-400 text-red-600" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight uppercase leading-none">
              Chicken Point
            </h1>
            {modoConsumo && (
              <span className="mt-1 inline-block rounded-full bg-red-900/60 px-2.5 py-0.5 text-xs font-semibold text-amber-200">
                {modoConsumo === 'aqui' ? 'Comer aquí' : 'Para llevar'}
              </span>
            )}
          </div>
        </div>

        <nav aria-label="Progreso del pedido" className="flex items-center gap-2 sm:gap-4">
          {PASOS.map((paso, index) => {
            const activo = pasoActual === paso.numero;
            const completado = pasoActual > paso.numero;

            return (
              <div key={paso.numero} className="flex items-center gap-2 sm:gap-4">
                <div className="flex flex-col items-center">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-extrabold transition-all ${
                      activo
                        ? 'bg-amber-400 text-red-950 ring-4 ring-white/40 scale-110'
                        : completado
                        ? 'bg-white text-red-700'
                        : 'bg-red-900/50 text-red-200'
                    }`}
                  >
                    {paso.numero}
                  </span>
                  <span
                    className={`mt-1 text-[11px] font-bold tracking-wide ${
                      activo ? 'text-white' : 'text-red-100/80'
                    }`}
                  >
                    {paso.etiqueta}
                  </span>
                </div>

                {index < PASOS.length - 1 && (
                  <div
                    className={`mb-4 h-1 w-6 rounded-full sm:w-12 ${
                      completado ? 'bg-amber-400' : 'bg-red-900/40'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={alVolverInicio}
          title="Volver al inicio"
          className="flex items-center gap-2 rounded-xl bg-white/15 px-3 py-2 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/25 active:scale-95 cursor-pointer"
        >
          <Home className="h-5 w-5" />
          <span className="hidden sm:inline">Inicio</span>
        </button>
      </div>
    </header>
  );
};

export default HeaderStepper;
