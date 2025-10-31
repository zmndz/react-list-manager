import React from 'react';

export default function ConfirmDialog({ open, title, description, onCancel, onConfirm }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
        <h3 className="text-lg font-semibold">{title || 'Are you sure?'}</h3>
        {description && <p className="text-sm text-gray-600 mt-2">{description}</p>}
        <div className="flex justify-end gap-2 mt-4">
          <button onClick={onCancel}
            className="border rounded px-3 py-2 text-sm hover:bg-gray-100">Cancel</button>
          <button onClick={onConfirm}
            className="bg-red-600 text-white rounded px-3 py-2 text-sm hover:bg-red-700">Delete</button>
        </div>
      </div>
    </div>
  );
}
