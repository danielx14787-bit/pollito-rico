import { ShoppingBag, Trash2, Plus, Minus, CreditCard } from 'lucide-react';
import { formatearCOP } from '../data/menuData';

const PanelCarrito = ({
  carrito,
  alCambiarCantidad,
  alEliminarItem,
  alVaciarCarrito,
  alConfirmarPedido,
}) => {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPagar = carrito.reduce(
    (acc, item) => acc + item.precioUnitario * item.cantidad,
    0
  );

  return (
    <aside className="flex flex-col rounded-3xl border border-stone-200 bg-white p-5 shadow-lg lg:sticky lg:top-24">
      <div className="flex items-center justify-between border-b border-stone-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-600">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-black uppercase text-stone-900">Tu Pedido</h2>
            <p className="text-xs font-medium text-stone-500">
              {totalUnidades} {totalUnidades === 1 ? 'producto' : 'productos'}
            </p>
          </div>
        </div>

        {carrito.length > 0 && (
          <button
            type="button"
            onClick={alVaciarCarrito}
            className="text-xs font-bold text-stone-400 transition hover:text-red-600 cursor-pointer"
          >
            Vaciar
          </button>
        )}
      </div>

      {carrito.length === 0 ? (
        <div className="my-10 flex flex-col items-center text-center text-stone-400">
          <ShoppingBag className="mb-2 h-12 w-12 stroke-1" />
          <p className="text-sm font-bold text-stone-600">Tu carrito está vacío</p>
          <p className="mt-1 text-xs">Toca cualquier producto del menú para agregarlo.</p>
        </div>
      ) : (
        <ul className="my-4 max-h-80 space-y-3 overflow-y-auto pr-1">
          {carrito.map((item) => (
            <li
              key={item.uid}
              className="flex items-start justify-between gap-3 rounded-2xl bg-stone-50 p-3 border border-stone-100"
            >
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-extrabold text-stone-900">{item.nombre}</h3>
                {item.detalles && (
                  <p className="mt-0.5 text-[11px] text-stone-500">{item.detalles}</p>
                )}
                <p className="mt-1 text-sm font-black text-red-600">
                  {formatearCOP(item.precioUnitario * item.cantidad)}
                </p>
              </div>

              <div className="flex flex-col items-end gap-2">
                <button
                  type="button"
                  onClick={() => alEliminarItem(item.uid)}
                  aria-label={`Eliminar ${item.nombre}`}
                  className="text-stone-400 transition hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-1.5 rounded-full bg-white px-1.5 py-0.5 border border-stone-200">
                  <button
                    type="button"
                    onClick={() => alCambiarCantidad(item.uid, -1)}
                    aria-label="Restar unidad"
                    className="flex h-6 w-6 items-center justify-center rounded-full text-stone-700 hover:bg-stone-100 cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[1.25rem] text-center text-xs font-black">
                    {item.cantidad}
                  </span>
                  <button
                    type="button"
                    onClick={() => alCambiarCantidad(item.uid, 1)}
                    aria-label="Sumar unidad"
                    className="flex h-6 w-6 items-center justify-center rounded-full text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="border-t border-stone-200 pt-4">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm font-bold text-stone-600">Total a pagar</span>
          <span className="text-2xl font-black text-stone-900">{formatearCOP(totalPagar)}</span>
        </div>

        <button
          type="button"
          disabled={carrito.length === 0}
          onClick={alConfirmarPedido}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-4 text-base font-black uppercase tracking-wide text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-700 active:scale-95 disabled:cursor-not-allowed disabled:bg-stone-300 disabled:shadow-none cursor-pointer"
        >
          <CreditCard className="h-5 w-5" />
          <span>Confirmar pedido</span>
        </button>
      </div>
    </aside>
  );
};

export default PanelCarrito;
