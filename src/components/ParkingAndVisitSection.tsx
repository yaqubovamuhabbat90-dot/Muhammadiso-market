import React, { useState } from 'react';
import { 
  Car, 
  MapPin, 
  Phone, 
  Clock, 
  ShieldCheck, 
  Navigation, 
  CheckCircle2, 
  Video, 
  Sparkles,
  Truck,
  Users
} from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';

interface ParkingAndVisitSectionProps {
  onOpenCameras: () => void;
  onOpenAssistant: () => void;
}

export const ParkingAndVisitSection: React.FC<ParkingAndVisitSectionProps> = ({
  onOpenCameras,
  onOpenAssistant,
}) => {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText(`${STORE_INFO.name}, ${STORE_INFO.address}`);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  return (
    <section id="parking-and-visit-section" className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 text-blue-300 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Car className="w-4 h-4 text-blue-400" />
            <span>Mashinada Keluvchilar Uchun Qulaylik</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Do'konimizga Mashinangizda Bemalol Keling!
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Do'konimiz oldida <strong>40+ o'rinli bepul va qo'riqlanadigan keng avtoturargoh</strong> mavjud. 
            Mashinangizni xavfsiz qoldirib, xarid qilishingiz yoki xaridlaringizni to'g'ridan-to'g'ri bagajingizga joylab berishimiz mumkin.
          </p>
        </div>

        {/* 3 Bento Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Parking Details */}
          <div className="bg-slate-800/90 border border-slate-700/80 rounded-3xl p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-500/30 text-blue-400 flex items-center justify-center">
                <Car className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">
                40+ Bepul Avtoturargoh O'rinlari
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Asfaltlangan, keng yo'lakli va har doim bo'sh joy topiladigan shinam parking. Barcha transport vositalari uchun bepul!
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-700/60">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Jami o'rinlar:</span>
                <span className="font-bold text-white">45 ta joy</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Hozirgi holat:</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  28 ta bo'sh joy mavjud
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Qo'riqlash xizmati:</span>
                <span className="text-white font-medium">24/7 Kamera nazorati</span>
              </div>
            </div>
          </div>

          {/* Card 2: Live Video Monitoring & Safety */}
          <div className="bg-slate-800/90 border border-slate-700/80 rounded-3xl p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-500/30 text-rose-400 flex items-center justify-center">
                <Video className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">
                Jonli Kameralar va Nazorat
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Do'konimizning barcha burchaklarida, go'sht-sut rastalari, kassa va avtoturargohda uzluksiz ishlovchi zamonaviy HD kameralar o'rnatilgan.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-700/60">
              <button
                id="parking-open-cameras-btn"
                onClick={onOpenCameras}
                className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md shadow-rose-900/30"
              >
                <Video className="w-4 h-4" />
                <span>Jonli Kameralarni Ko'rish (4 ta kamera)</span>
              </button>
              <p className="text-[11px] text-slate-400 text-center">
                Mijozlar kelishdan oldin navbatlarni jonli ko'rishlari mumkin
              </p>
            </div>
          </div>

          {/* Card 3: Store Address & Fast Contacts */}
          <div className="bg-slate-800/90 border border-slate-700/80 rounded-3xl p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                <Navigation className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">
                Manzil va Ish Vaqti
              </h3>
              <div className="space-y-2 text-sm text-slate-300">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{STORE_INFO.address}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{STORE_INFO.workingHours}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-700/60">
              <a
                href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
                className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md"
              >
                <Phone className="w-4 h-4 text-slate-950" />
                <span>Telefon: {STORE_INFO.phone}</span>
              </a>

              <button
                onClick={handleCopyAddress}
                className="w-full py-2 rounded-xl bg-slate-700/70 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all"
              >
                {copiedAddress ? "✓ Manzil nusxalandi!" : "Manzilni nusxalash"}
              </button>
            </div>
          </div>

        </div>

        {/* Delivery & In-Person Visit Promise Banner */}
        <div className="bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-500 border-2 border-yellow-300 rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 border border-white/40 text-white flex items-center justify-center shrink-0">
              <Truck className="w-8 h-8 text-white" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Kela olmasangiz — Yetkazib Berish MUTLAQO BEPUL!
              </h3>
              <p className="text-sm text-yellow-950 font-bold max-w-2xl">
                Agarda do'konga mashinada kela olmasangiz, shunchaki buyurtma bering yoki 
                <strong> +998 90 771 12 01</strong> ga telefon qiling. 0 so'mga yetkazib beramiz!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
              className="px-6 py-3.5 rounded-2xl bg-slate-950 hover:bg-slate-900 text-yellow-300 font-black text-sm transition-all shadow-lg active:scale-95 flex items-center gap-2 border border-slate-700"
            >
              <Phone className="w-4 h-4 text-yellow-300" />
              <span>Qo'ng'iroq Qilish</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
