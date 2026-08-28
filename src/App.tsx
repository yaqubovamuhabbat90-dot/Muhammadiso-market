/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Product, CategoryId, CartItem, OrderForm } from './types';
import { PRODUCTS } from './data/products';
import { STORE_INFO } from './data/storeInfo';

import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { ProductCatalog } from './components/ProductCatalog';
import { ParkingAndVisitSection } from './components/ParkingAndVisitSection';
import { StoreDirectorSection } from './components/StoreDirectorSection';
import { Footer } from './components/Footer';

import { StorekeeperChat } from './components/StorekeeperChat';
import { LiveCamerasModal } from './components/LiveCamerasModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';

import { 
  Phone, 
  MessageSquare, 
  Video, 
  ShoppingBag, 
  Truck, 
  Car, 
  ChevronUp,
  Sparkles
} from 'lucide-react';

export default function App() {
  const [products] = useState<Product[]>(PRODUCTS);
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Cart state persisted to localStorage
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('mm_market_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('mm_market_cart', JSON.stringify(cartItems));
    } catch {
      // ignore
    }
  }, [cartItems]);

  // Modal states
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [assistantInitialQuestion, setAssistantInitialQuestion] = useState<string | undefined>();
  const [isCamerasOpen, setIsCamerasOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProductDetails, setSelectedProductDetails] = useState<Product | null>(null);
  const [completedOrder, setCompletedOrder] = useState<{ id: string; form: OrderForm; total: number } | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Track window scroll for scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cart Handlers
  const handleAddToCart = (product: Product, qty: number = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      } else {
        return [...prev, { product, quantity: qty }];
      }
    });
  };

  const handleUpdateQuantity = (product: Product, delta: number) => {
    setCartItems(prev => {
      return prev
        .map(item => {
          if (item.product.id === product.id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Ask Storekeeper about specific product
  const handleAskStorekeeper = (product: Product) => {
    setAssistantInitialQuestion(`Assalomu alaykum! "${product.name}" haqida ma'lumot bera olasizmi? Bugun yangi keltirilganmi va narxi qancha?`);
    setIsAssistantOpen(true);
  };

  const handleScrollToProducts = () => {
    const el = document.getElementById('products-catalog-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenParkingSection = () => {
    const el = document.getElementById('parking-and-visit-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOrderCompleted = (orderData: { id: string; form: OrderForm; total: number }) => {
    setCompletedOrder(orderData);
    setCartItems([]);
    setIsCheckoutOpen(false);
  };

  const cartTotalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-emerald-500 selection:text-white">
      
      {/* Header */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartTotalCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAssistant={() => {
          setAssistantInitialQuestion(undefined);
          setIsAssistantOpen(true);
        }}
        onOpenCameras={() => setIsCamerasOpen(true)}
        onOpenParking={handleOpenParkingSection}
      />

      {/* Main Content */}
      <main className="flex-1">
        
        {/* Hero Banner with Free Delivery, Car Parking, Direct Phone & Guarantees */}
        <HeroBanner
          onOpenAssistant={() => {
            setAssistantInitialQuestion(undefined);
            setIsAssistantOpen(true);
          }}
          onOpenCameras={() => setIsCamerasOpen(true)}
          onOpenParking={handleOpenParkingSection}
          onScrollToProducts={handleScrollToProducts}
        />

        {/* Product Catalog with Categories & Instant Search */}
        <ProductCatalog
          products={products}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
          onOpenDetails={setSelectedProductDetails}
          onAskStorekeeper={handleAskStorekeeper}
          onOpenAssistant={() => {
            setAssistantInitialQuestion(undefined);
            setIsAssistantOpen(true);
          }}
        />

        {/* Car Parking & Store Visit Directions Section */}
        <ParkingAndVisitSection
          onOpenCameras={() => setIsCamerasOpen(true)}
          onOpenAssistant={() => {
            setAssistantInitialQuestion(undefined);
            setIsAssistantOpen(true);
          }}
        />

        {/* Store Director ABDUQODIROV MUHAMMADISO Guarantee Section */}
        <StoreDirectorSection
          onOpenAssistant={() => {
            setAssistantInitialQuestion(undefined);
            setIsAssistantOpen(true);
          }}
        />

      </main>

      {/* Footer */}
      <Footer
        onOpenAssistant={() => {
          setAssistantInitialQuestion(undefined);
          setIsAssistantOpen(true);
        }}
        onOpenCameras={() => setIsCamerasOpen(true)}
        onOpenParking={handleOpenParkingSection}
      />

      {/* Floating Action Buttons (Bottom Right & Mobile Sticky) */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
        
        {/* Scroll To Top */}
        {showScrollTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-3 rounded-2xl bg-white text-slate-700 hover:text-slate-900 border border-slate-200 shadow-lg hover:shadow-xl transition-all active:scale-95"
            aria-label="Yuqoriga qaytish"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
        )}

        {/* Floating Live Cameras Button */}
        <button
          onClick={() => setIsCamerasOpen(true)}
          className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-xl border border-slate-700 transition-all active:scale-95 group"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></span>
          <Video className="w-4 h-4 text-rose-400" />
          <span className="hidden sm:inline">Jonli kameralar</span>
        </button>

        {/* Floating Storekeeper AI Chat Button */}
        <button
          id="floating-assistant-btn"
          onClick={() => {
            setAssistantInitialQuestion(undefined);
            setIsAssistantOpen(true);
          }}
          className="flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-emerald-900/30 transition-all active:scale-95 border border-emerald-500/40"
        >
          <div className="relative">
            <MessageSquare className="w-5 h-5 text-amber-300" />
            <span className="w-2.5 h-2.5 bg-amber-400 rounded-full absolute -top-1 -right-1 border border-emerald-800"></span>
          </div>
          <span>Do'konchidan so'rang</span>
        </button>

        {/* Floating Call to Order Button */}
        <a
          id="floating-call-btn"
          href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
          className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow-xl transition-all active:scale-95 border border-amber-300"
        >
          <Phone className="w-4 h-4 text-slate-950 animate-bounce" />
          <span>{STORE_INFO.phone}</span>
        </a>

      </div>

      {/* Modals & Drawers */}
      <StorekeeperChat
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        onAddToCart={handleAddToCart}
        initialQuestion={assistantInitialQuestion}
      />

      <LiveCamerasModal
        isOpen={isCamerasOpen}
        onClose={() => setIsCamerasOpen(false)}
        onOpenParking={handleOpenParkingSection}
        onOpenAssistant={() => {
          setIsCamerasOpen(false);
          setIsAssistantOpen(true);
        }}
      />

      <ProductDetailModal
        product={selectedProductDetails}
        quantityInCart={
          selectedProductDetails
            ? cartItems.find(i => i.product.id === selectedProductDetails.id)?.quantity || 0
            : 0
        }
        onClose={() => setSelectedProductDetails(null)}
        onAddToCart={handleAddToCart}
        onUpdateQuantity={handleUpdateQuantity}
        onAskStorekeeper={handleAskStorekeeper}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        onOpenAssistant={() => {
          setIsCartOpen(false);
          setIsAssistantOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        onOrderCompleted={handleOrderCompleted}
      />

      <OrderSuccessModal
        orderData={completedOrder}
        onClose={() => setCompletedOrder(null)}
        onOpenCameras={() => setIsCamerasOpen(true)}
        onOpenAssistant={() => setIsAssistantOpen(true)}
      />

    </div>
  );
}
