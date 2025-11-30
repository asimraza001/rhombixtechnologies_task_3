import { BookCardProps } from "@/types";
import { Calendar, User, X } from "lucide-react";
import { useState } from "react";

export function BookCard({ book, onDelete, onBorrow, onReturn, onViewDetails }: BookCardProps) {
  const [borrowerName, setBorrowerName] = useState<string>('');
  const [showBorrowInput, setShowBorrowInput] = useState<boolean>(false);

  const handleBorrow = () => {
    if (borrowerName.trim()) {
      onBorrow(book.id, borrowerName);
      setBorrowerName('');
      setShowBorrowInput(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-1">{book.title}</h3>
          <p className="text-gray-600">{book.author}</p>
        </div>
        <button
          title="delete"
          onClick={() => onDelete(book.id)}
          className="text-red-500 hover:text-red-700"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="mb-4">
        <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
          {book.category}
        </span>
        <span className={`inline-block ml-2 text-xs px-2 py-1 rounded-full ${
          book.status === 'available' 
            ? 'bg-green-100 text-green-800' 
            : 'bg-orange-100 text-orange-800'
        }`}>
          {book.status === 'available' ? 'Available' : 'Borrowed'}
        </span>
      </div>

      {book.status === 'borrowed' && book.borrower && (
        <div className="mb-4 p-3 bg-gray-50 rounded">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
            <User className="w-4 h-4" />
            <span>{book.borrower}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>Since {book.borrowDate}</span>
          </div>
        </div>
      )}

      {showBorrowInput && (
        <div className="mb-4">
          <input
            type="text"
            placeholder="Borrower name..."
            value={borrowerName}
            onChange={(e) => setBorrowerName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded mb-2"
          />
        </div>
      )}

      <div className="flex gap-2">
        {book.status === 'available' ? (
          showBorrowInput ? (
            <>
              <button
                onClick={handleBorrow}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm"
              >
                Confirm
              </button>
              <button
                onClick={() => setShowBorrowInput(false)}
                className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 text-sm"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setShowBorrowInput(true)}
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm"
            >
              Borrow
            </button>
          )
        ) : (
          <button
            onClick={() => onReturn(book.id)}
            className="flex-1 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 text-sm"
          >
            Return
          </button>
        )}
        <button
          onClick={() => onViewDetails(book)}
          className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 text-sm"
        >
          Details
        </button>
      </div>
    </div>
  );
}