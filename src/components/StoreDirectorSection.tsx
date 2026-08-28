import React from 'react';
import { 
  ShieldCheck, 
  Phone, 
  Award, 
  CheckCircle2, 
  HeartHandshake, 
  Sparkles, 
  Star,
  Quote
} from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';

interface StoreDirectorSectionProps {
  onOpenAssistant: () => void;
}

export const StoreDirectorSection: React.FC<StoreDirectorSectionProps> = ({
  onOpenAssistant,
}) => {
  return (
    <section id="store-director-section" className="py-14 px-4 sm:px-6 lg:px-8 bg-orange-50/50">
      <div className="max-w-7xl mx-auto">
        
        <div className="bg-white rounded-3xl border-4 border-orange-200 shadow-md overflow-hidden p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Director Profile & Photo Representation */}
            <div className="lg:col-span-4 flex flex-col items-center text-center space-y-4">
              <div className="relative">
                <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-3xl overflow-hidden border-4 border-orange-500 shadow-xl bg-orange-100">
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"
                    alt="Abduqodirov Muhammadiso - Do'kon Rahbari"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="absolute -bottom-3 -right-3 bg-orange-600 text-white p-3 rounded-2xl shadow-lg border-2 border-white">
                  <ShieldCheck className="w-6 h-6 text-yellow-300" />
                </div>
              </div>

              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-800 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5 text-orange-600" />
                  Do'kon Boshlig'i & Asoschisi
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {STORE_INFO.director}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 font-bold">
                  Muhammadiso Do'koni Supermarketi
                </p>
              </div>

              {/* Direct call to director button */}
              <a
                href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-300 hover:bg-yellow-200 text-slate-950 font-black text-xs transition-all shadow-md active:scale-95 border-2 border-yellow-100"
              >
                <Phone className="w-4 h-4 text-slate-950" />
                <span>To'g'ridan-to'g'ri aloqa: {STORE_INFO.phone}</span>
              </a>
            </div>

            {/* Right: Personal Message & Guarantees */}
            <div className="lg:col-span-8 space-y-6">
              
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-orange-600 font-black text-xs uppercase tracking-wider">
                  <HeartHandshake className="w-4 h-4 text-orange-600" />
                  <span>Mijozlarga Rahbar Murojaati</span>
                </div>
                <h4 className="text-2xl sm:text-3xl font-black text-slate-900 leading-snug">
                  "Har bir go'sht va sut mahsulotimizning halolligi va yangiligiga shaxsan kafolat beraman!"
                </h4>
              </div>

              {/* Quote text */}
              <div className="relative bg-orange-50/70 border-2 border-orange-200 rounded-3xl p-6 text-slate-800 text-sm sm:text-base leading-relaxed space-y-3">
                <Quote className="w-8 h-8 text-orange-300 absolute top-4 right-4 -scale-x-100" />
                <p>
                  Assalomu alaykum, aziz qadrdonlar va mijozlarimiz! <strong>Muhammadiso Do'koni</strong>ni ochishdan asosiy maqsadimiz — xalqimiz dasturxoniga eng toza, sifatli, halol so'yilgan go'sht, tabiiy qishloq suti, sarxil meva-sabzavotlar va barcha ro'zg'or mahsulotlarini yetkazishdir.
                </p>
                <p>
                  Bizda xarid qilish nihoyatda qulay: xohlang mashinangizda keling (keng bepul avtoturargohimiz bor), xohlang kameralarimiz orqali do'konimizni jonli kuzating, xohlang uyda o'tirib buyurtma bering — <strong>yetkazib berishimiz mutlaqo bepul</strong>. Har qanday savol yoki takliflaringiz bo'lsa, bemalol <strong>+998 90 771 12 01</strong> raqamiga qo'ng'iroq qiling!
                </p>
                <div className="font-bold text-slate-900 pt-1 flex items-center gap-2">
                  <span>Hurmat bilan,</span>
                  <span className="text-orange-600 font-black text-lg">{STORE_INFO.director}</span>
                </div>
              </div>

              {/* 4 Core Principles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-white border-2 border-orange-100 shadow-2xs">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-xs text-slate-900 font-black block">100% Halol So'yilgan Go'sht</strong>
                    <span className="text-[11px] text-slate-600 font-medium">Har tong yangi qassoblik nazorati</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-white border-2 border-orange-100 shadow-2xs">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-xs text-slate-900 font-black block">Tabiiy Qishloq Suti</strong>
                    <span className="text-[11px] text-slate-600 font-medium">Qaymoq, qatiq va suzmalar har kuni yangi</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-white border-2 border-orange-100 shadow-2xs">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-xs text-slate-900 font-black block">Mutlaqo Bepul Yetkazish</strong>
                    <span className="text-[11px] text-slate-600 font-medium">30-45 daqiqa ichida yetib boradi</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-white border-2 border-orange-100 shadow-2xs">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-xs text-slate-900 font-black block">Keng Bepul Avtoturargoh</strong>
                    <span className="text-[11px] text-slate-600 font-medium">Mashina bilan xarid qilishga qulay</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
