import { categories } from '../data/mockData';

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export default function CategoryFilter({ selectedCategory, onSelectCategory }: CategoryFilterProps) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Shop by Category</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <button
          onClick={() => onSelectCategory('all')}
          className={`p-4 rounded-lg border-2 transition-all ${
            selectedCategory === 'all'
              ? 'border-slate-800 bg-slate-50'
              : 'border-gray-200 hover:border-slate-400'
          }`}
        >
          <div className="text-center">
            <div className="text-3xl mb-2">🛍️</div>
            <span className="font-semibold text-gray-800">All Products</span>
          </div>
        </button>
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            className={`rounded-lg overflow-hidden border-2 transition-all ${
              selectedCategory === category.id
                ? 'border-slate-800 ring-2 ring-slate-300'
                : 'border-gray-200 hover:border-slate-400'
            }`}
          >
            <div className="relative h-24">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                <span className="text-white font-bold text-sm px-2 text-center">
                  {category.name}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
