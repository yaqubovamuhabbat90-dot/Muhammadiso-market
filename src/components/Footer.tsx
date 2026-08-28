import React from 'react';
import { STORE_INFO } from '../data/storeInfo';
import { 
  Phone, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Truck, 
  Car, 
  Video, 
  Heart,
  MessageSquare
} from 'lucide-react';

interface FooterProps {
  onOpenAssistant: () => void;
  onOpenCameras: () => void;
  onOpenParking: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenAssistant,
  onOpenCameras,
  onOpenParking,
}) => {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pt-12 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Col 1: Brand & Director Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-orange-500 flex items-center justify-center text-white font-black text-xl shadow-md">
                M
              </div>
              <div>
                <span className="font-black text-lg text-white tracking-tight">
                  MUHAMMADISO DO'KONI
                </span>
                <p className="text-xs text-orange-400 font-bold">
                  Onlayn Supermarket & Do'kon
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-medium">
              Yangi sut, go'sht, sarxil meva-sabzavotlar va barcha ro'zg'or mahsulotlari. Mutlaqo bepul yetkazib berish va bepul avtoturargoh!
            </p>

            <div className="flex items-center gap-2 text-xs text-orange-300 bg-slate-900 p-3 rounded-2xl border border-slate-800 font-bold">
              <ShieldCheck className="w-4 h-4 text-green-400 shrink-0" />
              <span>Boshliq: <strong className="text-yellow-300 uppercase">{STORE_INFO.director}</strong></span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-black text-white uppercase tracking-wider">
              Xizmatlarimiz
            </h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <button
                  onClick={onOpenAssistant}
                  className="hover:text-orange-400 transition-colors flex items-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-orange-400" />
                  <span>Do'konchi bilan suhbatlashish</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenCameras}
                  className="hover:text-rose-400 transition-colors flex items-center gap-2"
                >
                  <Video className="w-3.5 h-3.5 text-rose-400" />
                  <span>Jonli do'kon kameralari</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenParking}
                  className="hover:text-blue-400 transition-colors flex items-center gap-2"
                >
                  <Car className="w-3.5 h-3.5 text-blue-400" />
                  <span>Mashinada kelish & Parking</span>
                </button>
              </li>
              <li className="flex items-center gap-2 text-green-400">
                <Truck className="w-3.5 h-3.5" />
                <span>Yetkazib berish: 100% Bepul</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Mahsulot Turlari */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Asosiy Bo'limlar
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>🥩 Halol mol va qo'y go'shtlari (Lahm, Qiyma, Qazi)</li>
              <li>🥛 Yangi qishloq suti, qaymoq, qatiq, suzma</li>
              <li>🍏 Sarxil mevalar va issiqxona sabzavotlari</li>
              <li>🍞 Issiq tandir non, patir va somsalar</li>
              <li>🍚 Lazer guruch, oliy nav un, o'simlik yog'i</li>
            </ul>
          </div>

          {/* Col 4: Contacts & Phone Call */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Bog'lanish va Buyurtma
            </h4>
            
            <div className="space-y-2 text-xs">
              <a
                href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 text-amber-400 hover:text-amber-300 font-extrabold text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>{STORE_INFO.phone}</span>
              </a>

              <div className="flex items-start gap-2 text-slate-400">
                <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <span>{STORE_INFO.address}</span>
              </div>

              <div className="flex items-center gap-2 text-slate-400">
                <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                <span>{STORE_INFO.workingHours}</span>
              </div>
            </div>

            <div className="pt-1">
              <a
                href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs transition-all active:scale-95"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Hozir Qo'ng'iroq Qilish</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} <strong>Muhammadiso Market</strong>. Barcha huquqlar himoyalangan.
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Do'kon boshlig'i:</span>
            <strong className="text-slate-200">{STORE_INFO.director}</strong>
          </div>
        </div>

      </div>
    </footer>
  );
};
