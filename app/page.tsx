'use client';

import React, { useState, useEffect } from 'react';
import { Search, Book as BookIcon, User, Calendar, Plus, X, Filter } from 'lucide-react';
import { Book } from '@/types';
import { Header } from '@/Components/Header';
import { SearchBar } from '@/Components/SearchBar';
import { Stats } from '@/Components/Stats';
import { BookGrid } from '@/Components/BookGrid';
import { AddBookModal } from '@/Components/AddBookModal';
import { BookDetailsModal } from '@/Components/BookDetailsModal';

export default function BookLibraryApp() {
  const [books, setBooks] = useState<Book[]>([]);
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([]);
  const [categories] = useState<string[]>(['Fiction', 'Non-Fiction', 'Science', 'History', 'Biography', 'Technology']);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  useEffect(() => {
    // Initialize with sample books
    const sampleBooks: Book[] = [
      { 
        id: 1, 
        title: 'The Great Gatsby', 
        author: 'F. Scott Fitzgerald', 
        category: 'Fiction', 
        status: 'available', 
        addedDate: '2024-01-15' 
      },
      { 
        id: 2, 
        title: 'Sapiens', 
        author: 'Yuval Noah Harari', 
        category: 'History', 
        status: 'borrowed', 
        borrower: 'John Doe', 
        borrowDate: '2024-11-20' 
      },
      { 
        id: 3, 
        title: 'Clean Code', 
        author: 'Robert Martin', 
        category: 'Technology', 
        status: 'available', 
        addedDate: '2024-02-10' 
      },
    ];
    setBooks(sampleBooks);
    setFilteredBooks(sampleBooks);
  }, []);

  useEffect(() => {
    let result = books;
    
    if (searchTerm) {
      result = result.filter(book => 
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (selectedCategory !== 'All') {
      result = result.filter(book => book.category === selectedCategory);
    }
    
    setFilteredBooks(result);
  }, [searchTerm, selectedCategory, books]);

  const addBook = (bookData: Omit<Book, 'id' | 'status' | 'addedDate'>) => {
    const newBook: Book = {
      ...bookData,
      id: Date.now(),
      status: 'available',
      addedDate: new Date().toISOString().split('T')[0]
    };
    setBooks([...books, newBook]);
    setShowAddModal(false);
  };

  const deleteBook = (id: number) => {
    setBooks(books.filter(book => book.id !== id));
  };

  const borrowBook = (id: number, borrower: string) => {
    setBooks(books.map(book => 
      book.id === id 
        ? { ...book, status: 'borrowed', borrower, borrowDate: new Date().toISOString().split('T')[0] }
        : book
    ));
  };

  const returnBook = (id: number) => {
    setBooks(books.map(book => 
      book.id === id 
        ? { ...book, status: 'available', borrower: undefined, borrowDate: undefined }
        : book
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <SearchBar 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          categories={categories}
          onAddClick={() => setShowAddModal(true)}
        />
        
        <Stats books={books} />
        
        <BookGrid 
          books={filteredBooks}
          onDelete={deleteBook}
          onBorrow={borrowBook}
          onReturn={returnBook}
          onViewDetails={setSelectedBook}
        />
      </main>

      {showAddModal && (
        <AddBookModal 
          onClose={() => setShowAddModal(false)}
          onAdd={addBook}
          categories={categories}
        />
      )}

      {selectedBook && (
        <BookDetailsModal 
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
        />
      )}
    </div>
  );
}