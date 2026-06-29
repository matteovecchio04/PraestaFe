import { categories } from '../../data/mockData';

export default function CategoryBadge({ categoryId, className = '' }) {
  const cat = categories.find(c => c.id === categoryId);
  if (!cat) return null;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${cat.color} ${className}`}>
      <span>{cat.icon}</span>
      {cat.label}
    </span>
  );
}
