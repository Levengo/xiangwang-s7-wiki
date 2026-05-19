import { X, Star, ExternalLink } from 'lucide-react';
import type { Item } from '../types';
import { cn } from '../utils/cn';

interface ItemModalProps {
  item: Item | null;
  onClose: () => void;
}

const categoryLabels = {
  skill: '使用技巧',
  accessory: '配件推荐',
};

const categoryColors = {
  skill: 'bg-blue-100 text-blue-700',
  accessory: 'bg-green-100 text-green-700',
};

export function ItemModal({ item, onClose }: ItemModalProps) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <div className="flex items-start justify-between p-6 border-b border-gray-100">
          <div>
            <span className={cn(
              'inline-block px-3 py-1 rounded-full text-sm font-medium mb-2',
              categoryColors[item.category]
            )}>
              {categoryLabels[item.category]}
            </span>
            <h2 className="text-2xl font-bold text-gray-900">{item.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Rating */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">推荐评分:</span>
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    'w-5 h-5',
                    i < item.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'
                  )}
                />
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="text-gray-700 leading-relaxed whitespace-pre-line">
            {item.content}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {item.tags.map(tag => (
              <span
                key={tag}
                className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Link */}
          {item.link && (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium pt-2"
            >
              查看详情 <ExternalLink className="w-4 h-4" />
            </a>
          )}

          {/* Meta */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-sm text-gray-400">
            <span>贡献者: {item.author}</span>
            <span>更新于 {item.updatedAt}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
