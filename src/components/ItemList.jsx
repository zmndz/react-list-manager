import React from 'react';
import ItemCard from './ItemCard';

export default function ItemList({ items, onEdit, onDelete }) {
  if (items.length === 0) {
    return <div className="p-8 text-center text-gray-600 border rounded bg-white shadow-sm">No items yet.</div>;
  }
  return (
    <div className="grid gap-3 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {items.map(item => (
        <ItemCard key={item.id} item={item} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
