import React from 'react';
import { Product } from '../types';
import { 
  Plus, 
  Minus, 
  ShoppingBag, 
  ShieldCheck, 
  Sparkles, 
  MessageSquareQuote,
  Star,
  Check
} from 'lucide-react';

interface ProductCardProps {
  product: Product;
  quantityInCart: number;
  onAddToCart: (product: Product, qty?: number) => void;
  onUpdateQuantity: (product: Product, delta: number) => void;
  onOpenDetails: (product: Product) => void;
  onAskStorekeeper: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  quantityInCart,
  onAddToCart,
  onUpdateQuantity,
  onOpenDetails,
  onAskStorekeeper,
}) => {
  const formatUZS = (price: number) => {
    return price.toLocaleString('uz-UZ') + " so'm";
  };

  const getBadgeStyle = (badge?: string) => {
    switch (badge) {
      case 'HIT':
        return 'bg-rose-500 text-white';
      case 'CHEGIRMA':
        return 'bg-amber-500 text-slate-950 font-bold';
      case 'YANGI':
        return 'bg-emerald-600 text-white';
      case 'TAVSIYA':
        return 'bg-indigo-600 text-white';
      default:
        return 'bg-slate-800 text-white';
    }
  };

  return (
    <div 
      id={`product-card-${product.id}`}
      className="group bg-white rounded-3xl border-4 border-orange-100 hover:border-orange-300 shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col justify-between overflow-hidden"
    >
      {/* Image Container */}
      <div className="relative aspect-4/3 overflow-hidden bg-orange-50/50 cursor-pointer" onClick={() => onOpenDetails(product)}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
          {product.badge && (
            <span className={`text-[10px] font-black tracking-wider px-2.5 py-0.5 rounded-lg uppercase shadow-xs ${getBadgeStyle(product.badge)}`}>
              {product.badge}
            </span>
          )}
          {product.isHalal && (
            <span className="bg-slate-950/85 backdrop-blur-xs text-amber-300 text-[10px] font-black px-2 py-0.5 rounded-lg flex items-center gap-1 border border-amber-400/30">
              <ShieldCheck className="w-3 h-3 text-green-400" />
              100% Halol
            </span>
          )}
        </div>

        {/* Fresh Today Tag */}
        {product.isFreshToday && (
          <div className="absolute bottom-2 left-2 z-10 bg-green-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-lg flex items-center gap-1 shadow-xs">
            <Sparkles className="w-3 h-3 text-yellow-300" />
            Bugun yangi kelgan
          </div>
        )}

        {/* Quick Ask Storekeeper Overlay Button */}
        <button
          id={`ask-btn-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onAskStorekeeper(product);
          }}
          className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/95 hover:bg-white text-orange-600 hover:text-orange-700 shadow-md transition-transform active:scale-90 border border-orange-200"
          title="Do'konchidan bu mahsulot haqida so'rash"
        >
          <MessageSquareQuote className="w-4 h-4 text-orange-600" />
        </button>
      </div>

      {/* Content Container */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        
        <div className="space-y-1.5">
          {/* Rating and Reviews */}
          <div className="flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="font-bold text-slate-800">{product.rating}</span>
              <span className="text-[11px] text-slate-400">({product.reviewsCount})</span>
            </div>
            <span className="text-[11px] text-orange-700 font-bold bg-orange-50 px-2 py-0.5 rounded-md border border-orange-100">
              {product.stockCount > 0 ? `${product.stockCount} ${product.unit} mavjud` : 'Tugagan'}
            </span>
          </div>

          {/* Product Name */}
          <h3 
            onClick={() => onOpenDetails(product)}
            className="font-black text-base text-slate-900 line-clamp-2 hover:text-orange-600 cursor-pointer transition-colors"
          >
            {product.name}
          </h3>

          {/* Short Description */}
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price & Action Section */}
        <div className="pt-2.5 border-t border-orange-100">
          <div className="flex items-baseline justify-between mb-2.5">
            <div>
              <div className="text-lg font-black text-orange-600">
                {formatUZS(product.price)}
              </div>
              <div className="text-[11px] text-slate-400 font-semibold">
                1 {product.unit} uchun
              </div>
            </div>
            {product.oldPrice && (
              <div className="text-xs text-slate-400 line-through font-medium">
                {formatUZS(product.oldPrice)}
              </div>
            )}
          </div>

          {/* Cart Quantity Stepper or Add Button */}
          {quantityInCart > 0 ? (
            <div className="flex items-center justify-between bg-orange-50 border-2 border-orange-200 rounded-2xl p-1">
              <button
                id={`decrease-qty-${product.id}`}
                onClick={() => onUpdateQuantity(product, -1)}
                className="w-8 h-8 rounded-xl bg-white text-orange-800 font-black flex items-center justify-center shadow-2xs hover:bg-orange-100 transition-colors"
                aria-label="Kamaytirish"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <div className="text-center px-2">
                <span className="font-black text-slate-900 text-sm">{quantityInCart}</span>
                <span className="text-[10px] text-orange-700 font-bold ml-1">{product.unit}</span>
              </div>
              <button
                id={`increase-qty-${product.id}`}
                onClick={() => onUpdateQuantity(product, 1)}
                className="w-8 h-8 rounded-xl bg-orange-500 text-white font-black flex items-center justify-center shadow-2xs hover:bg-orange-600 transition-colors"
                aria-label="Ko'paytirish"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              id={`add-to-cart-btn-${product.id}`}
              onClick={() => onAddToCart(product, 1)}
              className="w-full flex items-center justify-center gap-1.5 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs sm:text-sm shadow-md shadow-orange-500/25 transition-all active:scale-95 border border-orange-400"
            >
              <ShoppingBag className="w-4 h-4 text-yellow-300" />
              <span>Savatga qo'shish</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
