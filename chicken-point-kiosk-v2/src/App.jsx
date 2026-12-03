import { useState, useEffect } from 'react';
import { CATEGORIAS, PRODUCTOS } from './data/menuData';
import HeaderStepper from './components/HeaderStepper';
import PantallaInicio from './components/PantallaInicio';
import TarjetaProducto from './components/TarjetaProducto';
import ModalPersonalizar from './components/ModalPersonalizar';
import PanelCarrito from './components/PanelCarrito';
import ModalConfirmacion from './components/ModalConfirmacion';

const STORAGE_KEY = 'chicken_point_carrito_v1';

const App = () => {
  const [vista, setVista] = useState('inicio');
  const [modoConsumo, setModoConsumo] = useState('aqui');
  const [categoriaActiva, setCategoriaActiva] = useState('Todas');
  const [productoPersonalizando, setProductoPersonalizando] = useState(null);
  const [ordenConfirmada, setOrdenConfirmada] = useState(null);

  const [carrito, setCarrito] = useState(() => {
    try {
      const guardado = localStorage.getItem(STORAGE_KEY);
      return guardado ? JSON.parse(guardado) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
  }, [carrito]);

  const productosFiltrados =
    categoriaActiva === 'Todas'
      ? PRODUCTOS
      : PRODUCTOS.filter((producto) => producto.categoria === categoriaActiva);

  const agregarAlCarrito = (nuevoItem) => {
    setCarrito((prev) => {
      const existente = prev.find((item) => item.uid === nuevoItem.uid);
      if (existente) {
        return prev.map((item) =>
          item.uid === nuevoItem.uid
            ? { ...item, cantidad: item.cantidad + nuevoItem.cantidad }
            : item
        );
      }
      return [...prev, nuevoItem];
    });
    setProductoPersonalizando(null);
  };

  const agregarProductoDirecto = (producto) => {
    agregarAlCarrito({
      uid: producto.id,
      productoId: producto.id,
      nombre: producto.nombre,
      imagen: producto.imagen,
      precioUnitario: producto.precio,
      cantidad: 1,
      detalles: '',
    });
  };

  const cambiarCantidad = (uid, delta) => {
    setCarrito((prev) =>
      prev
        .map((item) =>
          item.uid === uid ? { ...item, cantidad: item.cantidad + delta } : item
        )
        .filter((item) => item.cantidad > 0)
    );
  };

  const eliminarItem = (uid) => {
    setCarrito((prev) => prev.filter((item) => item.uid !== uid));
  };

  const vaciarCarrito = () => setCarrito([]);

  const confirmarPedido = () => {
    const total = carrito.reduce(
      (acc, item) => acc + item.precioUnitario * item.cantidad,
      0
    );
    const turnoAleatorio = Math.floor(100 + Math.random() * 900);

    setOrdenConfirmada({
      turno: turnoAleatorio,
      modoConsumo,
      total,
    });
    setCarrito([]);
  };

  const reiniciarQuiosco = () => {
    setOrdenConfirmada(null);
    setCategoriaActiva('Todas');
    setVista('inicio');
  };

  if (vista === 'inicio') {
    return (
      <PantallaInicio
        modoConsumo={modoConsumo}
        alSeleccionarModo={setModoConsumo}
        alIniciarPedido={() => setVista('menu')}
      />
    );
  }

  const pasoStepper = ordenConfirmada ? 3 : carrito.length > 0 ? 2 : 1;

  return (
    <div className="min-h-screen bg-stone-100 pb-12">
      <HeaderStepper
        pasoActual={pasoStepper}
        modoConsumo={modoConsumo}
        alVolverInicio={() => setVista('inicio')}
      />

      <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {['Todas', ...CATEGORIAS].map((cat) => {
            const activa = categoriaActiva === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoriaActiva(cat)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-extrabold transition cursor-pointer ${
                  activa
                    ? 'bg-red-600 text-white shadow-md shadow-red-600/25'
                    : 'bg-white text-stone-700 hover:bg-stone-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section
            aria-label="Menú de productos"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 lg:col-span-8"
          >
            {productosFiltrados.map((producto) => (
              <TarjetaProducto
                key={producto.id}
                producto={producto}
                alSeleccionarProducto={setProductoPersonalizando}
                alAgregarRapido={agregarProductoDirecto}
              />
            ))}
          </section>

          <div className="lg:col-span-4">
            <PanelCarrito
              carrito={carrito}
              alCambiarCantidad={cambiarCantidad}
              alEliminarItem={eliminarItem}
              alVaciarCarrito={vaciarCarrito}
              alConfirmarPedido={confirmarPedido}
            />
          </div>
        </div>
      </main>

      <ModalPersonalizar
        producto={productoPersonalizando}
        alCerrar={() => setProductoPersonalizando(null)}
        alConfirmarPersonalizacion={agregarAlCarrito}
      />

      <ModalConfirmacion
        ordenConfirmada={ordenConfirmada}
        alNuevoPedido={reiniciarQuiosco}
      />
    </div>
  );
};

export default App;
