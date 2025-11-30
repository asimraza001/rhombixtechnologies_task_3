export interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  status: 'available' | 'borrowed';
  addedDate?: string;
  borrower?: string;
  borrowDate?: string;
}

export type BookStatus = 'available' | 'borrowed';

export interface StatCardProps {
  title: string;
  value: number;
  color: 'blue' | 'green' | 'orange';
}

export interface StatsProps {
  books: Book[];
}

export interface StatCardProps {
  title: string;
  value: number;
  color: 'blue' | 'green' | 'orange';
}

export interface BookGridProps {
  books: Book[];
  onDelete: (id: number) => void;
  onBorrow: (id: number, borrower: string) => void;
  onReturn: (id: number) => void;
  onViewDetails: (book: Book) => void;
}

export interface BookCardProps {
  book: Book;
  onDelete: (id: number) => void;
  onBorrow: (id: number, borrower: string) => void;
  onReturn: (id: number) => void;
  onViewDetails: (book: Book) => void;
}

export interface AddBookModalProps {
  onClose: () => void;
  onAdd: (bookData: Omit<Book, 'id' | 'status' | 'addedDate'>) => void;
  categories: string[];
}

export interface FormData {
  title: string;
  author: string;
  category: string;
}

export interface BookDetailsModalProps {
  book: Book;
  onClose: () => void;
}

export interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  categories: string[];
  onAddClick: () => void;
}
