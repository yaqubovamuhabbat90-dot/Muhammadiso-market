import React from 'react';
import { 
  Truck, 
  Phone, 
  Car, 
  Video, 
  MessageSquare, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Clock,
  HeartHandshake
} from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';

interface HeroBannerProps {
  onOpenAssistant: () => void;
  onOpenCameras: () => void;
  onOpenParking: () => void;
  onScrollToProducts: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onOpenAssistant,
  onOpenCameras,
  onOpenParking,
  onScrollToProducts,
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-orange-600 via-orange-500 to-amber-500 text-white pt-8 pb-12 px-4 sm:px-6 lg:px-8 shadow-md">
      {/* Background visual accents */}
      <div className="absolute top-0 right-0 -mt-16 -mr-16 w-96 h-96 bg-yellow-300/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-80 h-80 bg-red-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-8">
        
        {/* Top Badges */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-1.5 bg-black/25 border border-white/20 text-white text-xs font-black px-3.5 py-1.5 rounded-full shadow-xs">
            <ShieldCheck className="w-4 h-4 text-green-300" />
            <span>Boshliq: <strong className="text-yellow-300 uppercase">{STORE_INFO.director}</strong></span>
          </div>
          <div className="inline-flex items-center gap-1.5 bg-green-500 text-white text-xs font-black px-3.5 py-1.5 rounded-full shadow-xs">
            <Truck className="w-4 h-4 text-white" />
            <span>YETKAZIB BERISH: 100% BEPUL (0 SO'M)</span>
          </div>
          <div 
            onClick={onOpenCameras}
            className="inline-flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 cursor-pointer text-white text-xs font-black px-3.5 py-1.5 rounded-full shadow-xs transition-all"
          >
            <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
            <Video className="w-3.5 h-3.5" />
            <span>24/7 JONLI KAMERALAR</span>
          </div>
        </div>

        {/* Hero Main Intro Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none text-white drop-shadow-sm">
              MUHAMMADISO DO'KONI
            </h1>
            <p className="text-lg sm:text-2xl font-extrabold text-orange-100 max-w-3xl leading-snug">
              Har tong yangi so'yilgan <span className="text-yellow-300 underline decoration-white decoration-2">Halol Go'sht</span>, 
              tabiiy qishloq <span className="text-white bg-orange-700/40 px-2 py-0.5 rounded-xl">Suti va Qaymog'i</span>, issiq non va sarxil mahsulotlar!
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                id="hero-direct-call-btn"
                href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-black text-slate-950 bg-amber-300 hover:bg-yellow-200 transition-all shadow-xl active:scale-95 text-base border-2 border-yellow-100"
              >
                <Phone className="w-5 h-5 text-slate-950 animate-bounce" />
                <span>Buyurtma: {STORE_INFO.phone}</span>
              </a>

              <button
                id="hero-ask-storekeeper-btn"
                onClick={onOpenAssistant}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-black text-white bg-slate-900 hover:bg-slate-800 transition-all shadow-xl active:scale-95 text-base border border-slate-700"
              >
                <MessageSquare className="w-5 h-5 text-orange-400" />
                <span>Do'konchidan so'rang</span>
              </button>

              <button
                id="hero-view-products-btn"
                onClick={onScrollToProducts}
                className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-2xl font-bold text-white bg-white/20 hover:bg-white/30 transition-all active:scale-95 text-sm backdrop-blur-xs"
              >
                <span>Maxsulotlar</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-3xl p-5 border-2 border-white/20 space-y-3">
            <div className="flex items-center gap-3 pb-2 border-b border-white/20">
              <div className="w-12 h-12 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-black text-2xl shadow-md">
                ⚡
              </div>
              <div>
                <h3 className="font-black text-base text-white">Tezkor Xizmat</h3>
                <p className="text-xs text-orange-100">Abduqodirov Muhammadiso nazorati ostida</p>
              </div>
            </div>
            <p className="text-xs text-white/90 leading-relaxed">
              Bizda barcha oziq-ovqat va ro'zg'or mahsulotlari bor. Istalgan narsani savatchaga qo'shing yoki to'g'ridan-to'g'ri qo'ng'iroq qiling!
            </p>
            <div className="pt-1">
              <button
                onClick={onOpenAssistant}
                className="w-full py-2.5 rounded-xl bg-white text-orange-600 hover:bg-orange-50 font-black text-xs transition-all shadow-md flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-orange-600" />
                <span>Nima kerakligini so'rang — Bizda bor!</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3 Large Vibrant Feature Cards Grid matching Vibrant Palette */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          
          {/* 1. Green Card: Yetkazib Berish Bepul */}
          <div className="bg-green-500 rounded-3xl p-6 text-white flex items-center justify-between shadow-xl border-2 border-green-400/80 hover:scale-[1.02] transition-transform">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black italic tracking-tight">YETKAZIB BERISH</h2>
              <p className="text-4xl sm:text-5xl font-black mt-1 text-yellow-300 drop-shadow-xs">BEPUL!</p>
              <p className="text-xs font-bold text-green-100 mt-2">
                0 so'm — 30-45 daqiqada eshigingizda
              </p>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
              <Truck className="w-10 h-10 text-white" />
            </div>
          </div>

          {/* 2. Blue Card: Avtoturargoh */}
          <div 
            onClick={onOpenParking}
            className="bg-blue-600 rounded-3xl p-6 text-white flex items-center justify-between shadow-xl border-2 border-blue-500/80 hover:scale-[1.02] cursor-pointer transition-transform"
          >
            <div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">AVTOTURARGOH</h2>
              <p className="text-sm sm:text-base font-bold text-blue-100 mt-1">
                Moshinangizni bemalol tashlab keting
              </p>
              <p className="text-xs font-black text-yellow-300 mt-2">
                40+ o'rinli bepul & qo'riqlanadigan joy
              </p>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-3xl font-black shrink-0 text-white">
              P
            </div>
          </div>

          {/* 3. Rose Card: Xavfsizlik & 24/7 Kameralar */}
          <div 
            onClick={onOpenCameras}
            className="bg-rose-500 rounded-3xl p-6 text-white flex items-center justify-between shadow-xl border-2 border-rose-400/80 hover:scale-[1.02] cursor-pointer transition-transform"
          >
            <div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">XAVFSIZLIK</h2>
              <p className="text-sm sm:text-base font-bold text-rose-100 mt-1">
                24/7 Kameralar nazorati ostida
              </p>
              <p className="text-xs font-black text-yellow-300 mt-2 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                Jonli 4 ta kamerani ko'rish
              </p>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
              <Video className="w-10 h-10 text-white" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
