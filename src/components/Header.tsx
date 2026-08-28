import React from 'react';
import { 
  Phone, 
  Truck, 
  Car, 
  Video, 
  ShoppingBag, 
  Search, 
  MessageSquareText, 
  ShieldCheck, 
  Sparkles,
  MapPin,
  Clock
} from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAssistant: () => void;
  onOpenCameras: () => void;
  onOpenParking: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  onOpenAssistant,
  onOpenCameras,
  onOpenParking,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-4 border-orange-400 shadow-md">
      {/* Top Notice Bar */}
      <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white text-xs sm:text-sm py-2 px-4 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 font-medium">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5 bg-green-500 text-white px-3 py-0.5 rounded-full font-black text-xs tracking-wide shadow-xs">
              <Truck className="w-3.5 h-3.5" />
              YETKAZIB BERISH BEPUL! (0 SO'M)
            </span>
            <span className="hidden md:flex items-center gap-1.5 text-orange-50 font-bold">
              <Car className="w-3.5 h-3.5 text-amber-200" />
              Avtoturargoh: Moshinangizni bemalol tashlab keting (40+ o'rin)
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1 text-orange-100 font-semibold">
              <Clock className="w-3.5 h-3.5" />
              07:00 - 23:00 Har kuni
            </span>
            <a 
              id="header-phone-call-btn"
              href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-3.5 py-1 rounded-full text-xs transition-all shadow-sm active:scale-95 border border-amber-300"
            >
              <Phone className="w-3.5 h-3.5 text-slate-950 animate-bounce" />
              <span>Buyurtma: {STORE_INFO.displayPhone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo & Store Director Brand */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-orange-500 via-orange-600 to-amber-500 flex items-center justify-center text-white shadow-md shadow-orange-500/30 font-black text-xl tracking-tight">
              M
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-lg sm:text-2xl text-orange-600 tracking-tight">
                  MUHAMMADISO
                </span>
                <span className="bg-orange-500 text-white text-[11px] font-black px-2 py-0.5 rounded-lg uppercase tracking-wider shadow-xs">
                  DO'KONI
                </span>
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-600 font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
                <span>Boshliq: <strong className="text-slate-900 uppercase">{STORE_INFO.director}</strong></span>
              </div>
            </div>
          </div>

          {/* Search Input Bar */}
          <div className="hidden lg:flex flex-1 max-w-lg mx-4">
            <div className="relative w-full">
              <input
                id="search-products-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Yangi go'sht, sut, qaymoq, non, mevalar..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-orange-50/70 border-2 border-orange-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all text-slate-900 placeholder:text-slate-400 font-medium"
              />
              <Search className="w-4 h-4 text-orange-400 absolute left-3.5 top-3.5" />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600 bg-slate-200 rounded-full w-5 h-5 flex items-center justify-center"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Live Camera Button */}
            <button
              id="header-live-cameras-btn"
              onClick={onOpenCameras}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs sm:text-sm font-bold bg-rose-500 hover:bg-rose-600 text-white shadow-sm shadow-rose-500/25 transition-all active:scale-95"
              title="Do'kon jonli kameralarini ko'rish"
            >
              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
              <Video className="w-4 h-4 text-white" />
              <span className="hidden sm:inline">24/7 Kameralar</span>
            </button>

            {/* Parking & Directions */}
            <button
              id="header-parking-btn"
              onClick={onOpenParking}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs sm:text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-600/25 transition-all active:scale-95"
              title="Mashina bilan kelish & Avtoturargoh"
            >
              <Car className="w-4 h-4 text-white" />
              <span>Avtoturargoh</span>
            </button>

            {/* Do'konchi AI Assistant Chat Button */}
            <button
              id="header-assistant-btn"
              onClick={onOpenAssistant}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-black bg-orange-500 hover:bg-orange-600 text-white shadow-md shadow-orange-500/30 transition-all active:scale-95 border border-orange-400"
            >
              <MessageSquareText className="w-4 h-4" />
              <span>Do'konchi</span>
              <span className="bg-white/20 text-white text-[10px] px-1.5 py-0.5 rounded-md uppercase font-mono">
                Online
              </span>
            </button>

            {/* Cart Button */}
            <button
              id="header-cart-btn"
              onClick={onOpenCart}
              className="relative p-2 sm:px-3.5 sm:py-2 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition-all flex items-center gap-2 active:scale-95 shadow-md border border-slate-700"
              aria-label="Xarid savatchasi"
            >
              <ShoppingBag className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">Savat</span>
              {cartCount > 0 && (
                <span className="bg-orange-500 text-white text-xs font-black w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>

        {/* Mobile Search Bar */}
        <div className="mt-2.5 lg:hidden">
          <div className="relative w-full">
            <input
              id="search-products-mobile-input"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Yangi go'sht, sut, qaymoq, non, mevalar..."
              className="w-full pl-10 pr-4 py-2 rounded-2xl bg-orange-50 border-2 border-orange-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-slate-900 font-medium"
            />
            <Search className="w-4 h-4 text-orange-400 absolute left-3.5 top-2.5" />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-2 text-xs text-slate-400 hover:text-slate-600 bg-slate-200 rounded-full w-5 h-5 flex items-center justify-center"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
