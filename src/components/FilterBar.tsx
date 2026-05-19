import { Search } from 'lucide-react';
import type { FilterState } from '../types';
import { cn } from '../utils/cn';

interface FilterBarProps {
  filter: FilterState;
  onFilterChange: (filter: FilterState) => void;
  allTags: string[];
}

const categories = [
  { value: 'all', label: '全部' },
  { value: 'skill', label: '使用技巧' },
  { value: 'accessory', label: '配件推荐' },
];

export function FilterBar({ filter, onFilterChange, allTags }: FilterBarProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6 space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="搜索技巧或配件..."
          value={filter.search}
          onChange={(e) => onFilterChange({ ...filter, search: e.target.value })}
          className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
        />
      </div>

      {/* Category */}
      <div className="flex gap-2">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => onFilterChange({ ...filter, category: cat.value as any })}
            className={cn(
              'px-4 py-1.5 rounded-full text-sm font-medium transition-colors',
              filter.category === cat.value
                ? 'bg-primary-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Tags */}
      {filter.category !== 'all' && (
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => {
            const isSelected = filter.tags.includes(tag);
            return (
              <button
                key={tag}
                onClick={() => {
                  const newTags = isSelected
                    ? filter.tags.filter(t => t !== tag)
                    : [...filter.tags, tag];
                  onFilterChange({ ...filter, tags: newTags });
                }}
                className={cn(
                  'px-2 py-1 rounded text-xs transition-colors border',
                  isSelected
                    ? 'bg-primary-100 border-primary-500 text-primary-700'
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                )}
              >
                {tag}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
