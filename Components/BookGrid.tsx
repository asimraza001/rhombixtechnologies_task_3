import { BookGridProps } from "@/types";
import { BookIcon } from "lucide-react";
import { BookCard } from "./BookCard";

export function BookGrid({ books, onDelete, onBorrow, onReturn, onViewDetails }: BookGridProps) {
  if (books.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow-md">
        <BookIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">No books found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {books.map(book => (
        <BookCard 
          key={book.id}
          book={book}
          onDelete={onDelete}
          onBorrow={onBorrow}
          onReturn={onReturn}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
}