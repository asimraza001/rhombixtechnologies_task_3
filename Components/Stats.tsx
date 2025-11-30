import { StatCardProps, StatsProps } from "@/types";

export function Stats({ books }: StatsProps) {
  const totalBooks = books.length;
  const availableBooks = books.filter(b => b.status === 'available').length;
  const borrowedBooks = books.filter(b => b.status === 'borrowed').length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <StatCard title="Total Books" value={totalBooks} color="blue" />
      <StatCard title="Available" value={availableBooks} color="green" />
      <StatCard title="Borrowed" value={borrowedBooks} color="orange" />
    </div>
  );
}

function StatCard({ title, value, color }: StatCardProps) {
  const colors: Record<'blue' | 'green' | 'orange', string> = {
    blue: 'bg-blue-100 text-blue-800',
    green: 'bg-green-100 text-green-800',
    orange: 'bg-orange-100 text-orange-800'
  };

  return (
    <div className={`${colors[color]} rounded-lg p-6 shadow-md`}>
      <h3 className="text-sm font-semibold uppercase mb-2">{title}</h3>
      <p className="text-4xl font-bold">{value}</p>
    </div>
  );
}