import { useState } from 'react';
import { FilterBar } from './components/FilterBar';
import { ItemCard } from './components/ItemCard';
import { ItemModal } from './components/ItemModal';
import type { Item, FilterState } from './types';
import { mockItems, allTags } from './mock/data';
import { Car } from 'lucide-react';

function App() {
  const [filter, setFilter] = useState<FilterState>({
    category: 'all',
    search: '',
    tags: [],
  });
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);

  // Filter items
  const filteredItems = mockItems.filter(item => {
    // Category
    if (filter.category !== 'all' && item.category !== filter.category) {
      return false;
    }
    // Search
    if (filter.search) {
      const query = filter.search.toLowerCase();
      const matches =
        item.title.toLowerCase().includes(query) ||
        item.content.toLowerCase().includes(query) ||
        item.tags.some(t => t.toLowerCase().includes(query));
      if (!matches) return false;
    }
    // Tags
    if (filter.tags.length > 0 && !filter.tags.every(t => item.tags.includes(t))) {
      return false;
    }
    return true;
  });

  const skillCount = filteredItems.filter(i => i.category === 'skill').length;
  const accessoryCount = filteredItems.filter(i => i.category === 'accessory').length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary-600 text-white sticky top-0 z-40 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-2">
            <Car className="w-8 h-8" />
            <h1 className="text-2xl font-bold">向往S7 车友知识库</h1>
          </div>
          <p className="text-primary-100">
            汇集车友使用技巧 & 配件推荐，持续更新中...
          </p>
          <div className="mt-2 text-sm text-primary-100">
            当前共 {filteredItems.length} 条内容（{skillCount} 条技巧 / {accessoryCount} 个配件）
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          allTags={allTags}
        />

        {filteredItems.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <p className="text-lg">没有找到匹配的内容</p>
            <p className="text-sm mt-2">试试换个关键词或者筛选条件</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map(item => (
              <ItemCard
                key={item.id}
                item={item}
                onClick={setSelectedItem}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-4 py-8 text-center text-gray-400 text-sm">
        <p>车友共建 · 自由分享 · 持续更新</p>
        <p className="mt-1">向往S7 微信群出品</p>
      </footer>

      {/* Modal */}
      <ItemModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}

export default App;
