import React, { useState } from 'react';
import { CartItem, OrderForm } from '../types';
import { STORE_INFO } from '../data/storeInfo';
import { 
  X, 
  Truck, 
  Car, 
  Phone, 
  User, 
  MapPin, 
  CreditCard, 
  Banknote, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  MessageSquare
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onOrderCompleted: (orderData: { id: string; form: OrderForm; total: number }) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onOrderCompleted,
}) => {
  const [formData, setFormData] = useState<OrderForm>({
    name: '',
    phone: '+998 ',
    address: '',
    deliveryType: 'free_delivery',
    carModel: '',
    carNumber: '',
    notes: '',
    paymentMethod: 'cash',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const totalAmount = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const formatUZS = (price: number) => {
    return price.toLocaleString('uz-UZ') + " so'm";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || formData.phone.length < 9) {
      alert("Iltimos, ismingiz va to'liq telefon raqamingizni kiriting!");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      // Trigger celebratory confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore if not supported
      }

      const orderId = `MM-${Math.floor(100000 + Math.random() * 900000)}`;
      setIsSubmitting(false);
      onOrderCompleted({
        id: orderId,
        form: formData,
        total: totalAmount,
      });
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl max-h-[92vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-200">
        
        {/* Modal Header */}
        <div className="bg-orange-500 text-white p-5 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 text-white flex items-center justify-center">
              <Truck className="w-5 h-5 text-yellow-300" />
            </div>
            <div>
              <h3 className="font-black text-base sm:text-lg text-white">
                Buyurtmani Rasmiylashtirish
              </h3>
              <p className="text-xs text-orange-100 font-semibold">
                Yetkazib berish bepul yoki mashinada olib ketish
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

        {/* Modal Body / Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5 bg-orange-50/30">
          
          {/* 1. Delivery Type Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-black text-slate-600 uppercase tracking-wider">
              1. Qabul qilish usulini tanlang
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div
                onClick={() => setFormData({ ...formData, deliveryType: 'free_delivery' })}
                className={`p-4 rounded-3xl border-2 cursor-pointer transition-all ${
                  formData.deliveryType === 'free_delivery'
                    ? 'border-green-500 bg-green-50 text-green-950 shadow-xs'
                    : 'border-orange-100 bg-white text-slate-700 hover:border-orange-300'
                }`}
              >
                <div className="flex items-center gap-2 font-black text-sm mb-1 text-green-700">
                  <Truck className="w-4 h-4 text-green-600" />
                  <span>Bepul Yetkazib Berish (0 so'm)</span>
                </div>
                <p className="text-xs text-slate-600 font-medium">
                  30-45 daqiqa ichida xonadoningizga bepul yetkazamiz.
                </p>
              </div>

              <div
                onClick={() => setFormData({ ...formData, deliveryType: 'pickup_car' })}
                className={`p-4 rounded-3xl border-2 cursor-pointer transition-all ${
                  formData.deliveryType === 'pickup_car'
                    ? 'border-blue-600 bg-blue-50 text-blue-950 shadow-xs'
                    : 'border-orange-100 bg-white text-slate-700 hover:border-orange-300'
                }`}
              >
                <div className="flex items-center gap-2 font-black text-sm mb-1 text-blue-700">
                  <Car className="w-4 h-4 text-blue-600" />
                  <span>Mashinada Olib Ketish</span>
                </div>
                <p className="text-xs text-slate-600 font-medium">
                  Do'konimiz avtoturargohida mashinangiz bagajiga joylab beramiz.
                </p>
              </div>
            </div>
          </div>

          {/* 2. Customer Contact Details */}
          <div className="space-y-3 bg-white p-5 rounded-3xl border-2 border-orange-100">
            <label className="block text-xs font-black text-slate-600 uppercase tracking-wider">
              2. Siz bilan bog'lanish ma'lumotlari
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-700 font-bold mb-1">
                  Ismingiz *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Masalan: Sardor"
                    className="w-full pl-9 pr-3 py-2.5 rounded-2xl bg-orange-50/40 border border-orange-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-slate-900 font-bold"
                  />
                  <User className="w-4 h-4 text-orange-400 absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-700 font-bold mb-1">
                  Telefon raqamingiz *
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+998 90 123 45 67"
                    className="w-full pl-9 pr-3 py-2.5 rounded-2xl bg-orange-50/40 border border-orange-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-slate-900 font-bold"
                  />
                  <Phone className="w-4 h-4 text-orange-400 absolute left-3 top-3" />
                </div>
              </div>
            </div>

            {/* Address or Car details */}
            {formData.deliveryType === 'free_delivery' ? (
              <div>
                <label className="block text-xs text-slate-700 font-bold mb-1">
                  Yetkazib berish manzili *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Tuman, ko'cha, uy yoki mo'ljal..."
                    className="w-full pl-9 pr-3 py-2.5 rounded-2xl bg-orange-50/40 border border-orange-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-slate-900 font-medium"
                  />
                  <MapPin className="w-4 h-4 text-orange-400 absolute left-3 top-3" />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs text-slate-700 font-bold mb-1">
                    Mashina rusumi (avtomobil)
                  </label>
                  <input
                    type="text"
                    value={formData.carModel}
                    onChange={(e) => setFormData({ ...formData, carModel: e.target.value })}
                    placeholder="Masalan: Cobalt, Gentra, Tracker..."
                    className="w-full px-3 py-2.5 rounded-2xl bg-orange-50/40 border border-orange-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-900 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-700 font-bold mb-1">
                    Mashina davlat raqami
                  </label>
                  <input
                    type="text"
                    value={formData.carNumber}
                    onChange={(e) => setFormData({ ...formData, carNumber: e.target.value })}
                    placeholder="Masalan: 01 A 777 AA"
                    className="w-full px-3 py-2.5 rounded-2xl bg-orange-50/40 border border-orange-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-900 uppercase font-black"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs text-slate-700 font-bold mb-1">
                Qo'shimcha izoh yoki istaklaringiz
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={2}
                placeholder="Masalan: Go'shtni maydaroq to'g'rab bering, yoki issiq non qo'shing..."
                className="w-full px-3 py-2 rounded-2xl bg-orange-50/40 border border-orange-200 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-slate-900 resize-none font-medium"
              />
            </div>
          </div>

          {/* 3. Payment Method */}
          <div className="space-y-2 bg-white p-5 rounded-3xl border-2 border-orange-100">
            <label className="block text-xs font-black text-slate-600 uppercase tracking-wider">
              3. To'lov usuli
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'cash', name: 'Naqd pul', icon: Banknote },
                { id: 'click', name: 'Click', icon: CreditCard },
                { id: 'payme', name: 'Payme', icon: CreditCard },
                { id: 'card', name: 'Terminal / Karta', icon: CreditCard },
              ].map((pm) => {
                const Icon = pm.icon;
                const isSelected = formData.paymentMethod === pm.id;
                return (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: pm.id as any })}
                    className={`p-3 rounded-2xl border-2 text-center flex flex-col items-center gap-1 transition-all ${
                      isSelected
                        ? 'border-orange-500 bg-orange-50 text-orange-950 font-black shadow-2xs'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-orange-200'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-orange-600' : 'text-slate-400'}`} />
                    <span className="text-xs">{pm.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Order Summary & Director Guarantee */}
          <div className="bg-orange-50/80 border-2 border-orange-200 rounded-3xl p-4 space-y-2 text-xs">
            <div className="flex justify-between text-slate-700 font-semibold">
              <span>Mahsulotlar ({items.length} xil):</span>
              <span className="font-bold">{formatUZS(totalAmount)}</span>
            </div>
            <div className="flex justify-between text-green-600 font-black">
              <span>Yetkazib berish xizmati:</span>
              <span>MUTLAQO BEPUL (0 so'm)</span>
            </div>
            <div className="pt-2 border-t border-orange-200 flex justify-between text-sm font-black text-slate-900">
              <span>Jami to'lov:</span>
              <span className="text-orange-600 text-lg">{formatUZS(totalAmount)}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-600 pt-1 text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
              <span>Boshliq <strong>{STORE_INFO.director}</strong> sifat kafolati</span>
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-base shadow-lg shadow-orange-500/25 transition-all active:scale-95 flex items-center justify-center gap-2 border border-orange-400"
            >
              {isSubmitting ? (
                <span>Buyurtma rasmiylashtirilmoqda...</span>
              ) : (
                <>
                  <span>Buyurtmani Tasdiqlash</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
