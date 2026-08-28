import React from 'react';
import { CartItem, Product } from '../types';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Truck, 
  ArrowRight, 
  Phone, 
  ShieldCheck,
  Car
} from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (product: Product, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onProceedToCheckout: () => void;
  onOpenAssistant: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
  onOpenAssistant,
}) => {
  if (!isOpen) return null;

  const totalAmount = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const formatUZS = (price: number) => {
    return price.toLocaleString('uz-UZ') + " so'm";
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          
          {/* Drawer Header */}
          <div className="p-5 bg-orange-500 text-white flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 text-white flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-yellow-300" />
              </div>
              <div>
                <h3 className="font-black text-base text-white">Xarid Savatchasi</h3>
                <p className="text-xs text-orange-100 font-bold">
                  {items.length} xil mahsulot tanlandi
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white transition-all"
              aria-label="Yopish"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Delivery Banner inside Drawer */}
          <div className="bg-green-500 text-white p-3 flex items-center justify-between text-xs font-black shadow-xs">
            <span className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-white" />
              Yetkazib berish:
            </span>
            <span className="bg-white text-green-700 px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase">
              BEPUL (0 SO'M)
            </span>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-orange-50/40">
            {items.length > 0 ? (
              items.map((item) => (
                <div
                  key={item.product.id}
                  className="bg-white rounded-2xl p-3.5 border-2 border-orange-100 shadow-xs flex items-center gap-3"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 border border-orange-100"
                  />

                  <div className="flex-1 min-w-0 space-y-1">
                    <h4 className="font-black text-xs sm:text-sm text-slate-900 truncate">
                      {item.product.name}
                    </h4>
                    <div className="text-xs text-orange-600 font-black">
                      {formatUZS(item.product.price)} / {item.product.unit}
                    </div>
                    <div className="text-[11px] text-slate-400 font-semibold">
                      Jami: <strong className="text-slate-700">{formatUZS(item.product.price * item.quantity)}</strong>
                    </div>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-slate-400 hover:text-rose-600 p-1 transition-colors"
                      title="O'chirish"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center bg-orange-50 rounded-xl p-0.5 border border-orange-200">
                      <button
                        onClick={() => onUpdateQuantity(item.product, -1)}
                        className="w-6 h-6 rounded-lg bg-white text-slate-700 font-black flex items-center justify-center shadow-2xs hover:bg-orange-100 text-xs"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-black text-slate-800">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product, 1)}
                        className="w-6 h-6 rounded-lg bg-orange-500 text-white font-black flex items-center justify-center shadow-2xs hover:bg-orange-600 text-xs"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              /* Empty Cart State */
              <div className="text-center py-16 space-y-4">
                <div className="w-20 h-20 rounded-3xl bg-orange-100 text-orange-500 flex items-center justify-center mx-auto text-3xl">
                  🛒
                </div>
                <div className="space-y-1">
                  <h4 className="font-black text-base text-slate-800">Savatchangiz bo'sh</h4>
                  <p className="text-xs text-slate-500 font-medium max-w-xs mx-auto">
                    Katalogimizdan yangi sut, halol go'sht va boshqa mahsulotlarni tanlang!
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-2xl bg-orange-500 text-white text-xs font-black shadow-md active:scale-95"
                >
                  Xarid qilishni boshlash
                </button>
              </div>
            )}
          </div>

          {/* Drawer Footer & Checkout Actions */}
          {items.length > 0 && (
            <div className="p-4 bg-white border-t-2 border-orange-100 space-y-3">
              
              {/* Order Calculations */}
              <div className="space-y-1.5 text-xs text-slate-600 font-semibold">
                <div className="flex justify-between">
                  <span>Mahsulotlar summasi:</span>
                  <span className="font-bold text-slate-900">{formatUZS(totalAmount)}</span>
                </div>
                <div className="flex justify-between text-green-600 font-black">
                  <span>Yetkazib berish:</span>
                  <span>BEPUL (0 so'm)</span>
                </div>
                <div className="pt-2 border-t border-orange-100 flex justify-between text-base font-black text-slate-900">
                  <span>Umumiy to'lov:</span>
                  <span className="text-orange-600 text-lg">{formatUZS(totalAmount)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                <button
                  id="cart-proceed-checkout-btn"
                  onClick={onProceedToCheckout}
                  className="w-full py-3.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm shadow-md shadow-orange-500/25 transition-all active:scale-95 flex items-center justify-center gap-2 border border-orange-400"
                >
                  <span>Buyurtma berish</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Direct Call Order Option */}
                <a
                  href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
                  className="w-full py-3 rounded-2xl bg-amber-300 hover:bg-amber-400 text-slate-950 font-black text-xs transition-all flex items-center justify-center gap-2 shadow-xs"
                >
                  <Phone className="w-4 h-4 text-slate-950" />
                  <span>Telefon orqali tezkor buyurtma: {STORE_INFO.displayPhone}</span>
                </a>
              </div>

              <div className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
                <span>Boshliq Abduqodirov Muhammadiso nazorati ostida</span>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
