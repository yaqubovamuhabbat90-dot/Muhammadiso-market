import React, { useState, useMemo } from 'react';
import { Product, CategoryId, CartItem } from '../types';
import { ProductCard } from './ProductCard';
import { CategoryChips } from './CategoryChips';
import { 
  Filter, 
  SlidersHorizontal, 
  Sparkles, 
  ShieldCheck, 
  Phone, 
  MessageSquare,
  SearchX
} from 'lucide-react';
import { STORE_INFO } from '../data/storeInfo';

interface ProductCatalogProps {
  products: Product[];
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
  searchQuery: string;
  cartItems: CartItem[];
  onAddToCart: (product: Product, qty?: number) => void;
  onUpdateQuantity: (product: Product, delta: number) => void;
  onOpenDetails: (product: Product) => void;
  onAskStorekeeper: (product: Product) => void;
  onOpenAssistant: () => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  activeCategory,
  onSelectCategory,
  searchQuery,
  cartItems,
  onAddToCart,
  onUpdateQuantity,
  onOpenDetails,
  onAskStorekeeper,
  onOpenAssistant,
}) => {
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'fresh'>('popular');
  const [onlyHalal, setOnlyHalal] = useState(false);
  const [onlyFresh, setOnlyFresh] = useState(false);

  // Cart quantity lookup helper
  const cartQtyMap = useMemo(() => {
    const map = new Map<string, number>();
    cartItems.forEach(item => {
      map.set(item.product.id, item.quantity);
    });
    return map;
  }, [cartItems]);

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    return products
      .filter(p => {
        // Category filter
        if (activeCategory !== 'all' && p.category !== activeCategory) {
          return false;
        }
        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchDesc = p.description.toLowerCase().includes(q);
          const matchCat = p.category.toLowerCase().includes(q);
          if (!matchName && !matchDesc && !matchCat) return false;
        }
        // Halal filter
        if (onlyHalal && !p.isHalal) return false;
        // Fresh today filter
        if (onlyFresh && !p.isFreshToday) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'fresh') return (b.isFreshToday ? 1 : 0) - (a.isFreshToday ? 1 : 0);
        return b.rating * b.reviewsCount - a.rating * a.reviewsCount;
      });
  }, [products, activeCategory, searchQuery, onlyHalal, onlyFresh, sortBy]);

  return (
    <section id="products-catalog-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      
      {/* Section Title & Subtitle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-orange-600 font-black text-xs uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Muhammadiso Do'koni Katalogi</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
            Bugungi Maxsulotlarimiz
          </h2>
          <p className="text-slate-600 font-medium text-sm mt-1">
            Har kuni yangi so'yilgan go'sht, qaymoq, yangi pishirilgan non va barcha kerakli tovarlar. Bepul yetkazamiz!
          </p>
        </div>

        {/* Free Delivery Callout */}
        <div className="flex items-center gap-2 bg-green-500 text-white px-4 py-2.5 rounded-2xl text-xs font-black shadow-md self-start md:self-auto border border-green-400">
          <span>🚚 Barcha xaridlar uchun <strong>Yetkazib berish BEPUL! (0 so'm)</strong></span>
        </div>
      </div>

      {/* Category Chips Bar */}
      <CategoryChips
        activeCategory={activeCategory}
        onSelectCategory={onSelectCategory}
      />

      {/* Filter and Sort Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-3xl border-2 border-orange-100 shadow-sm">
        
        {/* Quick Toggles */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            id="filter-halal-toggle"
            onClick={() => setOnlyHalal(!onlyHalal)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black transition-all ${
              onlyHalal
                ? 'bg-orange-500 text-white shadow-xs border border-orange-400'
                : 'bg-orange-50 hover:bg-orange-100 text-slate-800 border border-orange-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
            <span>Faqat Halol</span>
          </button>

          <button
            id="filter-fresh-toggle"
            onClick={() => setOnlyFresh(!onlyFresh)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black transition-all ${
              onlyFresh
                ? 'bg-orange-500 text-white shadow-xs border border-orange-400'
                : 'bg-orange-50 hover:bg-orange-100 text-slate-800 border border-orange-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Bugun kelganlar</span>
          </button>

          <span className="text-xs text-slate-500 font-bold ml-2">
            Topildi: <strong className="text-orange-600 font-black">{filteredProducts.length}</strong> ta
          </span>
        </div>

        {/* Sort selector */}
        <div className="flex items-center gap-2">
          <label htmlFor="product-sort-select" className="text-xs text-slate-600 font-bold flex items-center gap-1">
            <SlidersHorizontal className="w-3.5 h-3.5 text-orange-500" />
            <span>Saralash:</span>
          </label>
          <select
            id="product-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-orange-50 border-2 border-orange-200 text-slate-800 text-xs font-bold rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="popular">Eng ommabop</option>
            <option value="fresh">Yangi kelganlar birinchi</option>
            <option value="price-asc">Narxi: Avval arzonlari</option>
            <option value="price-desc">Narxi: Avval qimmatlari</option>
          </select>
        </div>

      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              quantityInCart={cartQtyMap.get(product.id) || 0}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
              onOpenDetails={onOpenDetails}
              onAskStorekeeper={onAskStorekeeper}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white rounded-3xl border-4 border-orange-100 p-10 text-center space-y-4 max-w-lg mx-auto my-8 shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mx-auto text-2xl">
            🔍
          </div>
          <div className="space-y-1">
            <h3 className="font-black text-xl text-slate-900">Mahsulot topilmadi</h3>
            <p className="text-sm text-slate-600 font-medium">
              Siz qidirgan <em>"{searchQuery}"</em> bo'yicha hozircha natija chiqmadi.
              Do'konimizda 1000 dan ortiq mahsulotlar mavjud, bevosita do'konchimizdan so'rashingiz mumkin!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={onOpenAssistant}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs shadow-md"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Do'konchidan so'rash</span>
            </button>
            <a
              href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-amber-300 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-md"
            >
              <Phone className="w-4 h-4" />
              <span>{STORE_INFO.phone} ga qo'ng'iroq qilish</span>
            </a>
          </div>
        </div>
      )}

    </section>
  );
};
