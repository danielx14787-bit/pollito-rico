import { Utensils, ShoppingBag, ChevronRight, Flame } from 'lucide-react';

const PantallaInicio = ({ modoConsumo, alSeleccionarModo, alIniciarPedido }) => {
  return (
    <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-stone-950 text-white">
      <img
        src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=1400&q=80"
        alt="Balde de pollo crujiente Chicken Point"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-red-700/85 via-stone-950/60 to-stone-950/95" />

      <div className="relative z-10 flex items-center justify-between px-6 pt-6 sm:px-10">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-xl">
            <Flame className="h-9 w-9 fill-amber-400 text-red-600" />
          </div>
          <div>
            <span className="block text-2xl font-black tracking-tight uppercase leading-none">
              Chicken
            </span>
            <span className="block text-2xl font-black tracking-tight uppercase text-amber-300 leading-none">
              Point
            </span>
          </div>
        </div>
        <span className="rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
          Autoservicio Digital
        </span>
      </div>

      <div className="relative z-10 mx-auto my-auto max-w-3xl px-6 text-center">
        <p className="mb-3 inline-block rounded-full bg-amber-400 px-4 py-1 text-xs font-black uppercase tracking-wider text-red-950">
          Rápido · Fresco · Sin filas
        </p>
        <h1 className="text-5xl font-black tracking-tight uppercase drop-shadow-lg sm:text-7xl">
          ¡Pide a tu manera!
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-stone-200 sm:text-lg">
          Selecciona cómo deseas disfrutar tu orden hoy y arma tu combo en segundos.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
          <button
            type="button"
            onClick={() => alSeleccionarModo('aqui')}
            className={`group flex flex-col items-center justify-center gap-3 rounded-3xl border-4 p-7 transition-all duration-200 active:scale-95 cursor-pointer ${
              modoConsumo === 'aqui'
                ? 'border-amber-400 bg-red-600 text-white shadow-2xl shadow-red-600/40 scale-[1.02]'
                : 'border-white/20 bg-white/95 text-stone-900 hover:border-red-400'
            }`}
          >
            <div
              className={`flex h-16 w-16 items-center justify-center rounded-2xl transition ${
                modoConsumo === 'aqui'
                  ? 'bg-white text-red-600'
                  : 'bg-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white'
              }`}
            >
              <Utensils className="h-8 w-8" />
            </div>
            <span className="text-2xl font-black uppercase tracking-wide">Comer aquí</span>
            <span
              className={`text-xs font-medium ${
                modoConsumo === 'aqui' ? 'text-red-100' : 'text-stone-500'
              }`}
            >
              Servicio en bandeja para mesa
            </span>
          </button>

          <button
            type="button"
            onClick={() => alSeleccionarModo('llevar')}
            className={`group flex flex-col items-center justify-center gap-3 rounded-3xl border-4 p-7 transition-all duration-200 active:scale-95 cursor-pointer ${
              modoConsumo === 'llevar'
                ? 'border-amber-400 bg-red-600 text-white shadow-2xl shadow-red-600/40 scale-[1.02]'
                : 'border-white/20 bg-white/95 text-stone-900 hover:border-red-400'
            }`}
          >
            <div
              className={`flex h-16 w-16 items-center justify-center rounded-2xl transition ${
                modoConsumo === 'llevar'
                  ? 'bg-white text-red-600'
                  : 'bg-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white'
              }`}
            >
              <ShoppingBag className="h-8 w-8" />
            </div>
            <span className="text-2xl font-black uppercase tracking-wide">Para llevar</span>
            <span
              className={`text-xs font-medium ${
                modoConsumo === 'llevar' ? 'text-red-100' : 'text-stone-500'
              }`}
            >
              Empaque térmico listo para salir
            </span>
          </button>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-md px-6 pb-10">
        <button
          type="button"
          onClick={alIniciarPedido}
          className="flex w-full items-center justify-center gap-3 rounded-2xl bg-red-600 px-8 py-5 text-xl font-black uppercase tracking-wider text-white shadow-2xl shadow-red-950/60 transition hover:bg-red-500 active:scale-95 cursor-pointer"
        >
          <span>Iniciar pedido</span>
          <ChevronRight className="h-7 w-7" />
        </button>
      </div>
    </section>
  );
};

export default PantallaInicio;
