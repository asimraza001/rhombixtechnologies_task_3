import { BookIcon } from "lucide-react";

export function Header() {
  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center gap-3">
          <BookIcon className="w-8 h-8" />
          <h1 className="text-3xl font-bold">My Book Library</h1>
        </div>
      </div>
    </header>
  );
}