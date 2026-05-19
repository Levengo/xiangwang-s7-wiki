import { Star } from 'lucide-react';
import type { Item } from '../types';
import { cn } from '../utils/cn';

interface ItemCardProps {
  item: Item;
  onClick?: (item: Item) => void;
}

const categoryLabels = {
  skill: '使用技巧',
  accessory: '配件推荐',
};

const categoryColors = {
  skill: 'bg-blue-100 text-blue-700',
  accessory: 'bg-green-100 text-green-700',
};

export function ItemCard({ item, onClick }: ItemCardProps) {
  return (
    <div
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow cursor-pointer"
      onClick={() => onClick?.(item)}
    >
      <div className="flex items-start justify-between mb-3">
        <span className={cn(
          'px-2.5 py-0.5 rounded-full text-xs font-medium',
          categoryColors[item.category]
        )}>
          {categoryLabels[item.category]}
        </span>
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={cn(
                'w-4 h-4',
                i < item.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'
              )}
            />
          ))}
        </div>
      </div>

      <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {item.content}
      </p>

      <div className="flex flex-wrap gap-2 mb-3">
        {item.tags.map(tag => (
          <span
            key={tag}
            className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs text-gray-400">
        <span>by {item.author}</span>
        <span>{item.createdAt}</span>
      </div>
    </div>
  );
}
