import React, { useState } from 'react';
import { Product } from '../types';
import { 
  X, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ShieldCheck, 
  Sparkles, 
  Star, 
  Truck, 
  MessageSquare,
  CheckCircle2,
  Phone
} from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';

interface ProductDetailModalProps {
  product: Product | null;
  quantityInCart: number;
  onClose: () => void;
  onAddToCart: (product: Product, qty?: number) => void;
  onUpdateQuantity: (product: Product, delta: number) => void;
  onAskStorekeeper: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  quantityInCart,
  onClose,
  onAddToCart,
  onUpdateQuantity,
  onAskStorekeeper,
}) => {
  const [selectedQty, setSelectedQty] = useState(1);

  if (!product) return null;

  const formatUZS = (price: number) => {
    return price.toLocaleString('uz-UZ') + " so'm";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl max-h-[92vh] rounded-3xl shadow-2xl overflow-y-auto flex flex-col border-4 border-orange-200">
        
        {/* Modal Top Bar */}
        <div className="relative">
          <div className="aspect-16/10 sm:aspect-2/1 w-full bg-orange-100 overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-all shadow-md"
            aria-label="Yopish"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Badges on image */}
          <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
            {product.isHalal && (
              <span className="bg-green-600/90 backdrop-blur-xs text-white text-xs font-black px-3 py-1 rounded-xl border border-green-400 flex items-center gap-1 shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-white" />
                100% Halol
              </span>
            )}
            {product.isFreshToday && (
              <span className="bg-amber-300 text-slate-950 text-xs font-black px-3 py-1 rounded-xl flex items-center gap-1 shadow-xs border border-yellow-200">
                <Sparkles className="w-3.5 h-3.5" />
                Bugun yangi kelgan
              </span>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 space-y-5">
          
          {/* Header Info */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <div className="flex items-center gap-1 text-amber-500 font-black">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{product.rating}</span>
                </div>
                <span>•</span>
                <span className="font-semibold">{product.reviewsCount} ta xarid bahosi</span>
              </div>
              <span className="text-xs font-black text-green-700 bg-green-50 px-3 py-1 rounded-full border border-green-200">
                Mavjud: {product.stockCount} {product.unit}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
              {product.name}
            </h3>

            {/* Price and Unit */}
            <div className="flex items-baseline gap-3">
              <div className="text-2xl sm:text-3xl font-black text-orange-600">
                {formatUZS(product.price)}
              </div>
              <div className="text-xs text-slate-500 font-bold">
                1 {product.unit} narxi
              </div>
              {product.oldPrice && (
                <div className="text-sm text-slate-400 line-through font-semibold">
                  {formatUZS(product.oldPrice)}
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-black text-slate-500 uppercase tracking-wider">
              Mahsulot haqida ma'lumot
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed bg-orange-50/50 p-4 rounded-2xl border-2 border-orange-100 font-medium">
              {product.description}
            </p>
          </div>

          {/* Key Features */}
          {product.features && product.features.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-black text-slate-500 uppercase tracking-wider">
                Xususiyatlari & Afzalliklari
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-800 bg-white border-2 border-orange-100 p-3 rounded-2xl font-bold shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Free Delivery & Director Guarantee Callout */}
          <div className="bg-orange-50/80 border-2 border-orange-200 rounded-3xl p-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-800 font-bold">
            <div className="flex items-center gap-2 text-green-600 font-black">
              <Truck className="w-4 h-4 text-green-600" />
              <span>Yetkazib berish: <strong>Mutlaqo bepul!</strong></span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
              <ShieldCheck className="w-4 h-4 text-green-600" />
              <span>Rahbar: {STORE_INFO.director}</span>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="pt-2 border-t border-orange-100 flex flex-col sm:flex-row items-center gap-3">
            
            {/* Ask Storekeeper button */}
            <button
              onClick={() => {
                onClose();
                onAskStorekeeper(product);
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-orange-50 hover:bg-orange-100 text-orange-950 font-black text-xs transition-all active:scale-95 border border-orange-200"
            >
              <MessageSquare className="w-4 h-4 text-orange-600" />
              <span>Do'konchidan so'rash</span>
            </button>

            {/* Direct Phone Order */}
            <a
              href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl bg-amber-300 hover:bg-yellow-200 text-slate-950 font-black text-xs transition-all active:scale-95 border-2 border-yellow-100"
            >
              <Phone className="w-4 h-4" />
              <span>Telefon: {STORE_INFO.displayPhone}</span>
            </a>

            {/* Add to Cart button */}
            <button
              onClick={() => {
                onAddToCart(product, 1);
                onClose();
              }}
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm shadow-md shadow-orange-500/25 transition-all active:scale-95 border border-orange-400"
            >
              <ShoppingBag className="w-4 h-4 text-yellow-300" />
              <span>Savatga qo'shish ({formatUZS(product.price)})</span>
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};
