import { useState } from 'react';
import { X, Minus, Plus, ShoppingCart } from 'lucide-react';
import { OPCIONES_PERSONALIZACION, formatearCOP } from '../data/menuData';

const ModalPersonalizar = ({ producto, alCerrar, alConfirmarPersonalizacion }) => {
  const [tamano, setTamano] = useState(OPCIONES_PERSONALIZACION.tamanos[0]);
  const [bebida, setBebida] = useState(OPCIONES_PERSONALIZACION.bebidas[0]);
  const [salsa, setSalsa] = useState(OPCIONES_PERSONALIZACION.salsas[0]);
  const [cantidad, setCantidad] = useState(1);

  if (!producto) return null;

  const precioUnitario = producto.precio + tamano.recargo;
  const subtotal = precioUnitario * cantidad;

  const manejarAgregar = () => {
    alConfirmarPersonalizacion({
      uid: `${producto.id}-${tamano.id}-${bebida}-${salsa}`,
      productoId: producto.id,
      nombre: producto.nombre,
      imagen: producto.imagen,
      precioUnitario,
      cantidad,
      detalles: `${tamano.nombre} · ${bebida} · Salsa ${salsa}`,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-personalizar"
    >
      <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl">
        <button
          type="button"
          onClick={alCerrar}
          aria-label="Cerrar personalización"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-stone-700 transition hover:bg-red-100 hover:text-red-600 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="flex flex-col justify-between bg-stone-50 p-6">
            <div>
              <img
                src={producto.imagen}
                alt={producto.nombre}
                className="aspect-square w-full rounded-2xl object-cover shadow-md"
              />
              <h2
                id="titulo-personalizar"
                className="mt-4 text-2xl font-black uppercase text-stone-900"
              >
                {producto.nombre}
              </h2>
              <p className="mt-1 text-sm text-stone-600">{producto.descripcion}</p>
            </div>

            <div className="mt-6 rounded-2xl bg-white p-4 border border-stone-200">
              <span className="text-xs font-bold uppercase text-stone-400">Precio base</span>
              <p className="text-xl font-black text-red-600">{formatearCOP(producto.precio)}</p>
            </div>
          </div>

          <div className="flex flex-col justify-between p-6">
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wide text-stone-800">
                  1. Elige el tamaño
                </h3>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {OPCIONES_PERSONALIZACION.tamanos.map((opcion) => {
                    const seleccionado = tamano.id === opcion.id;
                    return (
                      <button
                        key={opcion.id}
                        type="button"
                        onClick={() => setTamano(opcion)}
                        className={`rounded-xl border-2 p-3 text-left transition cursor-pointer ${
                          seleccionado
                            ? 'border-red-600 bg-red-50 text-red-900'
                            : 'border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        <span className="block text-sm font-bold">{opcion.nombre}</span>
                        <span className="text-xs font-semibold text-stone-500">
                          {opcion.recargo > 0 ? `+${formatearCOP(opcion.recargo)}` : 'Incluido'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wide text-stone-800">
                  2. Bebida
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {OPCIONES_PERSONALIZACION.bebidas.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setBebida(item)}
                      className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                        bebida === item
                          ? 'bg-red-600 text-white shadow-sm'
                          : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wide text-stone-800">
                  3. Salsa
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {OPCIONES_PERSONALIZACION.salsas.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSalsa(item)}
                      className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                        salsa === item
                          ? 'bg-red-600 text-white shadow-sm'
                          : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-stone-200 pt-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-extrabold uppercase text-stone-700">Cantidad</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setCantidad((prev) => Math.max(1, prev - 1))}
                    aria-label="Disminuir cantidad"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-200 text-stone-800 transition hover:bg-stone-300 active:scale-90 cursor-pointer"
                  >
                    <Minus className="h-5 w-5" />
                  </button>
                  <span className="w-8 text-center text-xl font-black">{cantidad}</span>
                  <button
                    type="button"
                    onClick={() => setCantidad((prev) => prev + 1)}
                    aria-label="Aumentar cantidad"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white transition hover:bg-red-700 active:scale-90 cursor-pointer"
                  >
                    <Plus className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={manejarAgregar}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-600 px-6 py-4 text-base font-black uppercase tracking-wide text-white shadow-lg shadow-red-600/30 transition hover:bg-red-700 active:scale-95 cursor-pointer"
              >
                <ShoppingCart className="h-5 w-5" />
                <span>Agregar al pedido · {formatearCOP(subtotal)}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalPersonalizar;
