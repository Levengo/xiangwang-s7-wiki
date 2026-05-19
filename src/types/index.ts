export type Category = 'skill' | 'accessory';

export interface Item {
  id: string;
  title: string;
  content: string;
  category: Category;
  tags: string[];
  author: string;
  createdAt: string;
  updatedAt: string;
  rating: number;
  image?: string;
  link?: string;
}

export interface FilterState {
  category: Category | 'all';
  search: string;
  tags: string[];
}
