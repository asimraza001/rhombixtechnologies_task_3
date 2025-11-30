import { BookDetailsModalProps } from "@/types";
import { X } from "lucide-react";

export function BookDetailsModal({ book, onClose }: BookDetailsModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Book Details</h2>
          <button title="close" onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-gray-600">Title</label>
            <p className="text-lg">{book.title}</p>
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-600">Author</label>
            <p className="text-lg">{book.author}</p>
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-600">Category</label>
            <p className="text-lg">{book.category}</p>
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-600">Status</label>
            <p className="text-lg capitalize">{book.status}</p>
          </div>

          {book.status === 'borrowed' && book.borrower && (
            <>
              <div>
                <label className="text-sm font-semibold text-gray-600">Borrowed By</label>
                <p className="text-lg">{book.borrower}</p>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-600">Borrow Date</label>
                <p className="text-lg">{book.borrowDate}</p>
              </div>
            </>
          )}

          <div>
            <label className="text-sm font-semibold text-gray-600">Added Date</label>
            <p className="text-lg">{book.addedDate}</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Close
        </button>
      </div>
    </div>
  );
}