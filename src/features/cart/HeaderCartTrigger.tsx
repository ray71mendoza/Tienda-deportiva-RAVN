import { ShoppingBag } from 'lucide-react';
import { emitCartDrawerState, useCartStore } from './useCartStore';

export default function HeaderCartTrigger() {
  const { hydrated, summary } = useCartStore();
  const count = hydrated ? summary.totalUnits : 0;

  return (
    <button
      type="button"
      onClick={() => emitCartDrawerState(true)}
      className="relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-sm border border-[#2a332a] bg-[#1d241d] px-3 text-sm font-semibold text-[#f7f6f0] transition-colors hover:border-[#f2cd24] hover:text-[#f2cd24]"
      aria-label={`Abrir lista de pedido (${count} ${count === 1 ? 'unidad' : 'unidades'})`}
    >
      <ShoppingBag className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">Pedido</span>
      <span
        className="inline-flex min-w-[1.5rem] items-center justify-center rounded-full bg-[#f2cd24] px-1.5 py-0.5 text-xs font-extrabold text-[#111511]"
        aria-live="polite"
      >
        {count}
      </span>
    </button>
  );
}
