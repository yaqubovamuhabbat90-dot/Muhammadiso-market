import React from 'react';
import { OrderForm } from '../types';
import { STORE_INFO } from '../data/storeInfo';
import { 
  CheckCircle2, 
  Phone, 
  Truck, 
  Car, 
  Video, 
  ShieldCheck, 
  Home,
  MessageSquare
} from 'lucide-react';

interface OrderSuccessModalProps {
  orderData: { id: string; form: OrderForm; total: number } | null;
  onClose: () => void;
  onOpenCameras: () => void;
  onOpenAssistant: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  orderData,
  onClose,
  onOpenCameras,
  onOpenAssistant,
}) => {
  if (!orderData) return null;

  const formatUZS = (price: number) => {
    return price.toLocaleString('uz-UZ') + " so'm";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border-4 border-orange-200 text-center p-6 sm:p-8 space-y-6">
        
        {/* Animated Check Icon */}
        <div className="w-20 h-20 rounded-3xl bg-green-100 text-green-600 border-4 border-green-400 flex items-center justify-center mx-auto shadow-md">
          <CheckCircle2 className="w-10 h-10 animate-pulse text-green-600" />
        </div>

        {/* Heading */}
        <div className="space-y-1">
          <span className="bg-orange-100 text-orange-800 text-[11px] font-black px-3.5 py-1 rounded-full uppercase tracking-wider">
            Buyurtma #{orderData.id} Qabul Qilindi
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 pt-2">
            Rahmat, {orderData.form.name}!
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Sizning buyurtmangiz muvaffaqiyatli qabul qilindi. Tez orada yetkazib berish xizmatimiz bepul yetkazib beradi!
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-orange-50/60 border-2 border-orange-200 rounded-3xl p-5 text-xs text-left space-y-2.5">
          <div className="flex items-center justify-between text-slate-600 font-semibold">
            <span>Yetkazish turi:</span>
            <span className="font-black text-slate-900 flex items-center gap-1">
              {orderData.form.deliveryType === 'free_delivery' ? (
                <>
                  <Truck className="w-3.5 h-3.5 text-green-600" />
                  Bepul Yetkazib berish (30-45 daqiqa)
                </>
              ) : (
                <>
                  <Car className="w-3.5 h-3.5 text-blue-600" />
                  Do'kondan mashinada olib ketish
                </>
              )}
            </span>
          </div>

          <div className="flex items-center justify-between text-slate-600 font-semibold">
            <span>Bog'lanish telefoni:</span>
            <span className="font-black text-slate-900">{orderData.form.phone}</span>
          </div>

          {orderData.form.address && (
            <div className="flex items-start justify-between text-slate-600 font-semibold">
              <span>Manzil:</span>
              <span className="font-black text-slate-900 text-right max-w-[60%]">{orderData.form.address}</span>
            </div>
          )}

          <div className="pt-2 border-t border-orange-200 flex items-center justify-between text-sm font-black text-slate-900">
            <span>To'lov summasi:</span>
            <span className="text-orange-600 font-black text-lg">{formatUZS(orderData.total)}</span>
          </div>
        </div>

        {/* Live Call and Cameras options */}
        <div className="space-y-2.5 pt-1">
          <a
            href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
            className="w-full py-3.5 rounded-2xl bg-amber-300 hover:bg-yellow-200 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 border-2 border-yellow-100"
          >
            <Phone className="w-4 h-4 text-slate-950" />
            <span>Do'konga qo'ng'iroq qilish: {STORE_INFO.phone}</span>
          </a>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                onClose();
                onOpenCameras();
              }}
              className="py-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-black flex items-center justify-center gap-1.5 transition-all border border-rose-200"
            >
              <Video className="w-4 h-4 text-rose-600" />
              <span>Jonli kameralar</span>
            </button>

            <button
              onClick={onClose}
              className="py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-black flex items-center justify-center gap-1.5 transition-all shadow-sm"
            >
              <Home className="w-4 h-4" />
              <span>Bosh sahifa</span>
            </button>
          </div>
        </div>

        {/* Director Guarantee */}
        <div className="text-[11px] text-slate-500 flex items-center justify-center gap-1 pt-1 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
          <span>Do'kon boshlig'i <strong>{STORE_INFO.director}</strong> shaxsiy nazorati ostida</span>
        </div>

      </div>
    </div>
  );
};
