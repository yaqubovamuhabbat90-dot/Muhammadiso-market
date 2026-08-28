import React, { useState, useEffect } from 'react';
import { CameraFeed } from '../types';
import { STORE_CAMERAS, STORE_INFO } from '../data/storeInfo';
import { 
  Video, 
  X, 
  Maximize2, 
  Grid2X2, 
  Eye, 
  RefreshCw, 
  ShieldCheck, 
  Car, 
  Phone, 
  Activity,
  Layers,
  Sparkles
} from 'lucide-react';

interface LiveCamerasModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenParking: () => void;
  onOpenAssistant: () => void;
}

export const LiveCamerasModal: React.FC<LiveCamerasModalProps> = ({
  isOpen,
  onClose,
  onOpenParking,
  onOpenAssistant,
}) => {
  const [selectedCam, setSelectedCam] = useState<CameraFeed>(STORE_CAMERAS[0]);
  const [viewMode, setViewMode] = useState<'single' | 'grid'>('single');
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Live CCTV timestamp clock
  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-GB'));
      setCurrentDate(now.toISOString().split('T')[0]);
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 600);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-950 text-white w-full max-w-5xl h-[92vh] sm:h-[88vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-800">
        
        {/* Modal Top Bar */}
        <div className="bg-slate-900 border-b border-slate-800 px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base sm:text-lg text-white">
                  Muhammadiso Market — Jonli Kuzatuv Kameralari
                </h3>
                <span className="inline-flex items-center gap-1 bg-rose-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                  LIVE HD
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Do'kon zallari, go'sht-sut rastalari, kassa va avtoturargohni real vaqtda kuzatishingiz mumkin
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View Mode Switcher */}
            <div className="hidden sm:flex items-center bg-slate-800 p-1 rounded-2xl border border-slate-700">
              <button
                onClick={() => setViewMode('single')}
                className={`px-3 py-1 text-xs font-black rounded-xl transition-all ${
                  viewMode === 'single' ? 'bg-orange-500 text-white shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
              >
                Katta ko'rinish
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1 text-xs font-black rounded-xl transition-all flex items-center gap-1 ${
                  viewMode === 'grid' ? 'bg-orange-500 text-white shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Grid2X2 className="w-3.5 h-3.5" />
                4 ta kamera
              </button>
            </div>

            <button
              onClick={handleRefresh}
              className={`p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all ${isRefreshing ? 'animate-spin' : ''}`}
              title="Kamerani yangilash"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-rose-900/40 text-slate-300 hover:text-rose-300 transition-all"
              aria-label="Yopish"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Camera Selector Tabs (Single View Mode) */}
        <div className="bg-slate-900/70 border-b border-slate-800 px-4 py-2 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-2 min-w-max">
            {STORE_CAMERAS.map((cam) => {
              const isSelected = selectedCam.id === cam.id && viewMode === 'single';
              return (
                <button
                  key={cam.id}
                  onClick={() => {
                    setSelectedCam(cam);
                    setViewMode('single');
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-black transition-all ${
                    isSelected
                      ? 'bg-orange-500 text-white shadow-md'
                      : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700/60'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-yellow-300' : 'bg-green-400 animate-pulse'}`} />
                  <span>{cam.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main View Area */}
        <div className="flex-1 bg-slate-950 p-4 overflow-y-auto">
          {viewMode === 'single' ? (
            /* Single Large Camera Feed */
            <div className="relative w-full h-full min-h-[360px] rounded-2xl overflow-hidden bg-black border border-slate-800 shadow-2xl flex flex-col justify-between">
              
              {/* CCTV Camera Stream Image with scanline simulation */}
              <div className="absolute inset-0">
                <img
                  src={selectedCam.image}
                  alt={selectedCam.name}
                  className="w-full h-full object-cover opacity-90 transition-opacity duration-300"
                />
                {/* Scanline & CCTV vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60 pointer-events-none" />
                <div className="absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] opacity-25 pointer-events-none" />
              </div>

              {/* Top CCTV Info Overlay */}
              <div className="relative z-10 p-4 flex items-start justify-between">
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700/80 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></span>
                    <span className="font-mono text-xs font-bold text-rose-400">REC</span>
                    <span className="text-xs font-black text-white">{selectedCam.name}</span>
                  </div>
                  <div className="font-mono text-[11px] text-slate-300">
                    {selectedCam.zone}
                  </div>
                </div>

                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700/80 font-mono text-xs text-right text-emerald-400 font-bold space-y-0.5">
                  <div>{currentDate} {currentTime}</div>
                  <div className="text-[10px] text-slate-300 flex items-center justify-end gap-1.5">
                    <span>{selectedCam.quality}</span>
                    <span>•</span>
                    <span>{selectedCam.fps} FPS</span>
                    <span>•</span>
                    <span className="text-amber-400 flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {selectedCam.viewers} tomoshabin
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom CCTV Status Banner */}
              <div className="relative z-10 p-4 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 bg-black/60 backdrop-blur-xs border-t border-slate-800/80">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-500/30">
                      SIGNAL ALO DARAJADA
                    </span>
                    <span className="text-xs text-slate-300 font-medium">
                      Do'kon holati: <strong className="text-white">Ochiq, xizmat ko'rsatilmoqda</strong>
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 max-w-xl">
                    {selectedCam.description}
                  </p>
                </div>

                {/* Direct Action triggers */}
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={onOpenParking}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all active:scale-95"
                  >
                    <Car className="w-3.5 h-3.5" />
                    <span>Mashinada kelish</span>
                  </button>
                  <a
                    href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs transition-all active:scale-95"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{STORE_INFO.phone}</span>
                  </a>
                </div>
              </div>

            </div>
          ) : (
            /* 4-Grid Quad Camera Layout */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 h-full">
              {STORE_CAMERAS.map((cam) => (
                <div
                  key={cam.id}
                  onClick={() => {
                    setSelectedCam(cam);
                    setViewMode('single');
                  }}
                  className="relative rounded-2xl overflow-hidden bg-black border border-slate-800 hover:border-emerald-500/60 transition-all cursor-pointer aspect-16/10 flex flex-col justify-between p-3 group"
                >
                  <img
                    src={cam.image}
                    alt={cam.name}
                    className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60 pointer-events-none" />

                  {/* Top Header */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="bg-black/70 px-2 py-1 rounded text-[10px] font-mono text-rose-400 font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping"></span>
                      <span>{cam.name}</span>
                    </div>
                    <span className="bg-black/70 px-2 py-0.5 rounded text-[10px] font-mono text-emerald-400">
                      {cam.quality}
                    </span>
                  </div>

                  {/* Bottom Info */}
                  <div className="relative z-10 flex items-center justify-between text-[11px] text-slate-300">
                    <span>{cam.zone}</span>
                    <span className="text-amber-300 font-bold group-hover:underline">
                      Kattalashtirish ↗
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-900 border-t border-slate-800 px-5 py-3 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Do'kon boshlig'i <strong>{STORE_INFO.director}</strong> xavfsizlik va sanitariya kafolati</span>
          </div>
          <div>
            <span>Yetkazib berish bepul | Telefon: <strong className="text-amber-400">{STORE_INFO.phone}</strong></span>
          </div>
        </div>

      </div>
    </div>
  );
};
