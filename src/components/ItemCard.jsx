import React from 'react';

export default function ItemCard({ item, onEdit, onDelete }) {
  const formatDate = iso => new Date(iso).toLocaleString();

  return (
    <div className="border rounded-lg bg-white p-4 shadow-sm flex justify-between items-start">
      <div className="flex flex-col">
        <h4 className="font-semibold text-lg">{item.title}</h4>
        <p className="text-sm text-gray-600">{item.subtitle || <i>No subtitle</i>}</p>
        <span className="text-xs text-gray-500 mt-1">{formatDate(item.createdAt)}</span>
      </div>
      <div className="flex flex-col gap-2">
        <button onClick={() => onEdit(item)} className="text-sm px-3 py-1 rounded hover:bg-gray-100">Edit</button>
        <button onClick={() => onDelete(item)} className="text-sm text-red-600 px-3 py-1 rounded hover:bg-red-50">Delete</button>
      </div>
    </div>
  );
}
