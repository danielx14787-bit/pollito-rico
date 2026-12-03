import { CheckCircle2, RotateCcw } from 'lucide-react';
import { formatearCOP } from '../data/menuData';

const ModalConfirmacion = ({ ordenConfirmada, alNuevoPedido }) => {
  if (!ordenConfirmada) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-7 text-center shadow-2xl">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-12 w-12" />
        </div>

        <h2 className="mt-4 text-2xl font-black uppercase text-stone-900">
          ¡Pedido confirmado!
        </h2>
        <p className="mt-1 text-sm text-stone-500">
          Tu pago simulado fue aprobado. Pasa a recoger tu orden cuando veas tu turno en pantalla.
        </p>

        <div className="my-6 rounded-2xl border-2 border-dashed border-red-300 bg-red-50 p-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-red-600">
            Número de turno
          </span>
          <p className="mt-1 text-5xl font-black tracking-tight text-red-700">
            #{ordenConfirmada.turno}
          </p>
          <span className="mt-2 inline-block rounded-full bg-white px-3 py-1 text-xs font-bold text-stone-700">
            Modalidad: {ordenConfirmada.modoConsumo === 'aqui' ? 'Comer aquí' : 'Para llevar'}
          </span>
        </div>

        <div className="mb-6 flex items-center justify-between rounded-xl bg-stone-100 px-4 py-3 text-sm">
          <span className="font-bold text-stone-600">Total pagado:</span>
          <span className="text-lg font-black text-stone-900">
            {formatearCOP(ordenConfirmada.total)}
          </span>
        </div>

        <button
          type="button"
          onClick={alNuevoPedido}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-600 px-6 py-4 text-base font-black uppercase tracking-wide text-white shadow-lg transition hover:bg-red-700 active:scale-95 cursor-pointer"
        >
          <RotateCcw className="h-5 w-5" />
          <span>Nuevo pedido</span>
        </button>
      </div>
    </div>
  );
};

export default ModalConfirmacion;
