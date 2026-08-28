import React from 'react';
import { CategoryId } from '../types';
import { CATEGORIES } from '../data/products';
import { 
  Store, 
  Milk, 
  Beef, 
  Apple, 
  Croissant, 
  Coffee, 
  Package, 
  Sparkles 
} from 'lucide-react';

interface CategoryChipsProps {
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
}

export const CategoryChips: React.FC<CategoryChipsProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Milk': return <Milk className="w-4 h-4" />;
      case 'Beef': return <Beef className="w-4 h-4" />;
      case 'Apple': return <Apple className="w-4 h-4" />;
      case 'Croissant': return <Croissant className="w-4 h-4" />;
      case 'Coffee': return <Coffee className="w-4 h-4" />;
      case 'Package': return <Package className="w-4 h-4" />;
      default: return <Store className="w-4 h-4" />;
    }
  };

  return (
    <div className="w-full overflow-x-auto pb-2 scrollbar-none">
      <div className="flex items-center gap-2 min-w-max">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              id={`category-chip-${cat.id}`}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all whitespace-nowrap active:scale-95 ${
                isActive
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30 border-2 border-orange-400'
                  : 'bg-white hover:bg-orange-50 text-slate-800 border-2 border-orange-100 hover:border-orange-300 shadow-2xs'
              }`}
            >
              <span className={isActive ? 'text-yellow-300' : 'text-orange-500'}>
                {getCategoryIcon(cat.icon)}
              </span>
              <span>{cat.name}</span>
              <span className={`text-[11px] px-2 py-0.5 rounded-full font-black ${
                isActive ? 'bg-orange-700 text-white' : 'bg-orange-100/80 text-orange-700'
              }`}>
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
