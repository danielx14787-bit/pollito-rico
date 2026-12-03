import { Plus, SlidersHorizontal } from 'lucide-react';
import { formatearCOP } from '../data/menuData';

const TarjetaProducto = ({ producto, alSeleccionarProducto, alAgregarRapido }) => {
  const manejarClickPrincipal = () => {
    if (producto.personalizable) {
      alSeleccionarProducto(producto);
    } else {
      alAgregarRapido(producto);
    }
  };

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-stone-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl">
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-100">
          <img
            src={producto.imagen}
            alt={producto.nombre}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span className="absolute top-2.5 left-2.5 rounded-full bg-stone-900/80 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
            {producto.categoria}
          </span>
        </div>

        <h3 className="mt-3.5 text-lg font-extrabold text-stone-900 leading-snug">
          {producto.nombre}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs text-stone-500">{producto.descripcion}</p>
      </div>

      <div className="mt-4 pt-2">
        <p className="mb-3 text-center text-2xl font-black text-stone-900">
          {formatearCOP(producto.precio)}
        </p>

        <button
          type="button"
          onClick={manejarClickPrincipal}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-extrabold uppercase tracking-wider text-white shadow-md shadow-red-600/20 transition hover:bg-red-700 active:scale-95 cursor-pointer"
        >
          {producto.personalizable ? (
            <>
              <SlidersHorizontal className="h-4 w-4" />
              <span>Personalizar</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              <span>Agregar</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
};

export default TarjetaProducto;
