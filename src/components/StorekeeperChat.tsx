import React, { useState, useRef, useEffect } from 'react';
import { Product, ChatMessage } from '../types';
import { STORE_INFO, QUICK_STOREKEEPER_QUESTIONS } from '../data/storeInfo';
import { PRODUCTS } from '../data/products';
import { 
  MessageSquare, 
  Send, 
  Phone, 
  X, 
  Bot, 
  User, 
  ShoppingBag, 
  ShieldCheck, 
  Sparkles, 
  Minimize2, 
  Maximize2,
  Volume2,
  VolumeX,
  Plus
} from 'lucide-react';

interface StorekeeperChatProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, qty?: number) => void;
  initialQuestion?: string;
}

export const StorekeeperChat: React.FC<StorekeeperChatProps> = ({
  isOpen,
  onClose,
  onAddToCart,
  initialQuestion,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'storekeeper',
      text: `Assalomu alaykum! "Muhammadiso Market" onlayn do'koniga xush kelibsiz. Men sizning shaxsiy do'konchingizman.\n\nBugun yangi sog'ilgan qishloq suti, halol so'yilgan mol va qo'y go'shtlari, issiq tandir nonlar keldi! Yetkazib berishimiz MUTLAQO BEPUL! Qanday mahsulot kerak yoki qanday savolingiz bor?`,
      timestamp: 'Hozir',
      suggestedProducts: [PRODUCTS[0], PRODUCTS[6]], // Sut and Mol go'shti
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Handle initial question from external click (e.g. "Do'konchidan so'rash" on a product)
  useEffect(() => {
    if (initialQuestion && isOpen) {
      handleSendMessage(initialQuestion);
    }
  }, [initialQuestion, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsLoading(true);

    try {
      // Call server endpoint
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: messages.map(m => ({
            role: m.sender === 'user' ? 'user' : 'model',
            text: m.text,
          })),
        }),
      });

      const data = await res.json();
      const replyText = data.reply || "Assalomu alaykum! Do'konimizda barcha mahsulotlar bor. +998 90 771 12 01 raqamiga telefon qilishingiz mumkin.";

      // Match products for interactive preview in chat
      const lower = query.toLowerCase();
      let matchedProducts: Product[] = [];
      if (lower.includes('sut') || lower.includes('qatiq') || lower.includes('qaymoq')) {
        matchedProducts = PRODUCTS.filter(p => p.category === 'sut').slice(0, 2);
      } else if (lower.includes('gosht') || lower.includes("go'sht") || lower.includes('mol') || lower.includes("qo'y") || lower.includes('qiyma')) {
        matchedProducts = PRODUCTS.filter(p => p.category === 'gosht').slice(0, 2);
      } else if (lower.includes('meva') || lower.includes('pomidor') || lower.includes('bodring') || lower.includes('olma')) {
        matchedProducts = PRODUCTS.filter(p => p.category === 'meva-sabzavot').slice(0, 2);
      } else if (lower.includes('non') || lower.includes('somsa') || lower.includes('patir')) {
        matchedProducts = PRODUCTS.filter(p => p.category === 'non-qandolat').slice(0, 2);
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'storekeeper',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedProducts: matchedProducts.length > 0 ? matchedProducts : undefined,
      };

      setMessages(prev => [...prev, botMsg]);

      // Voice read aloud if unmuted
      if (!isMuted && 'speechSynthesis' in window) {
        try {
          const utterance = new SpeechSynthesisUtterance(replyText.replace(/[*#]/g, ''));
          utterance.lang = 'uz-UZ';
          window.speechSynthesis.speak(utterance);
        } catch {
          // ignore audio failure
        }
      }

    } catch (err) {
      console.error('Chat error:', err);
      // Fallback
      setMessages(prev => [
        ...prev,
        {
          id: `bot-fallback-${Date.now()}`,
          sender: 'storekeeper',
          text: `Assalomu alaykum! Do'konimizda barcha mahsulotlar yangi va yetkazib berishimiz bepul. To'g'ridan-to'g'ri bog'lanish va buyurtma uchun +998 90 771 12 01 ga qo'ng'iroq qiling!`,
          timestamp: 'Hozir',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl h-[92vh] sm:h-[85vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden border-4 border-orange-200">
        
        {/* Header */}
        <div className="bg-orange-500 text-white p-4 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-white/20 border-2 border-white/40 overflow-hidden flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                  alt="Do'konchi"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-orange-500 absolute -bottom-0.5 -right-0.5"></span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-base text-white">Do'konchi (Muhammadiso Do'koni)</h3>
                <span className="bg-white/20 text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                  Online
                </span>
              </div>
              <p className="text-xs text-orange-100 font-bold">
                Bepul yetkazib berish & Mahsulotlar bo'yicha yordamchi
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
              className="p-2.5 rounded-2xl bg-amber-300 hover:bg-yellow-200 text-slate-950 transition-all shadow-xs border-2 border-yellow-100"
              title="To'g'ridan-to'g'ri telefon qilish"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={onClose}
              className="p-2 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white transition-all"
              aria-label="Yopish"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Phone & Guarantee Banner */}
        <div className="bg-green-500 text-white px-4 py-2 flex flex-wrap items-center justify-between text-xs font-black shadow-xs">
          <span className="flex items-center gap-1.5 font-bold">
            <ShieldCheck className="w-4 h-4 text-white" />
            Rahbar: <strong>{STORE_INFO.director}</strong> (100% Halol va sifat kafolati)
          </span>
          <a 
            href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
            className="text-yellow-200 font-black hover:underline"
          >
            Telefon: {STORE_INFO.phone}
          </a>
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-orange-50/30">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'storekeeper' && (
                <div className="w-8 h-8 rounded-2xl bg-orange-500 text-white flex items-center justify-center shrink-0 mt-1 shadow-xs">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}

              <div className={`max-w-[85%] sm:max-w-[75%] space-y-2`}>
                <div
                  className={`p-4 rounded-3xl text-xs sm:text-sm leading-relaxed shadow-xs ${
                    msg.sender === 'user'
                      ? 'bg-orange-500 text-white rounded-br-xs font-bold'
                      : 'bg-white text-slate-800 border-2 border-orange-100 rounded-tl-xs whitespace-pre-line font-medium'
                  }`}
                >
                  {msg.text}
                </div>

                {/* Suggested Products attached to message */}
                {msg.suggestedProducts && msg.suggestedProducts.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <div className="text-[11px] font-black text-slate-700 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                      Tavsiya etilgan mahsulotlar:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {msg.suggestedProducts.map((prod) => (
                        <div
                          key={prod.id}
                          className="bg-white rounded-2xl border-2 border-orange-100 p-2.5 flex items-center gap-2 shadow-2xs"
                        >
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="w-12 h-12 rounded-xl object-cover"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="font-black text-xs text-slate-900 truncate">
                              {prod.name}
                            </div>
                            <div className="text-orange-600 font-black text-xs">
                              {prod.price.toLocaleString('uz-UZ')} so'm/{prod.unit}
                            </div>
                          </div>
                          <button
                            onClick={() => onAddToCart(prod, 1)}
                            className="p-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white shrink-0 shadow-xs"
                            title="Savatga qo'shish"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className={`text-[10px] text-slate-400 font-semibold ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.timestamp}
                </div>
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-2xl bg-slate-900 text-white flex items-center justify-center shrink-0 mt-1">
                  <User className="w-4 h-4 text-slate-200" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-2.5 justify-start">
              <div className="w-8 h-8 rounded-2xl bg-orange-500 text-white flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white p-3.5 rounded-3xl border-2 border-orange-100 rounded-tl-xs shadow-2xs flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-bounce [animation-delay:0.4s]"></span>
                <span className="text-xs text-slate-600 font-bold ml-1">Do'konchi javob yozmoqda...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggested Question Chips */}
        <div className="p-2.5 bg-orange-50/80 border-t-2 border-orange-100 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-1.5 min-w-max">
            <span className="text-[11px] font-black text-slate-700 mr-1">Tezkor savollar:</span>
            {QUICK_STOREKEEPER_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q.text)}
                className="text-xs bg-white hover:bg-orange-100 text-slate-800 hover:text-orange-950 border-2 border-orange-200 px-3.5 py-1.5 rounded-full font-bold transition-all shadow-2xs whitespace-nowrap active:scale-95"
              >
                {q.text}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-3.5 bg-white border-t-2 border-orange-100">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              id="do-konchi-chat-input"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Do'konchidan so'rang: Masalan 'Sut narxi qancha?', 'Bugungi go'sht yangimi?'..."
              className="flex-1 px-4 py-3 rounded-2xl bg-orange-50/40 border-2 border-orange-100 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-slate-900 placeholder:text-slate-400 font-medium"
            />
            <button
              id="do-konchi-send-btn"
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className="px-6 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 disabled:bg-slate-200 text-white font-black transition-all shadow-md active:scale-95 flex items-center justify-center border border-orange-400"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
