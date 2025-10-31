import React, { useState, useEffect, useRef } from 'react';

export default function ModalForm({ mode, initial, onClose, onSubmit }) {
  const [title, setTitle] = useState(initial?.title || '');
  const [subtitle, setSubtitle] = useState(initial?.subtitle || '');
  const [error, setError] = useState(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const escHandler = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', escHandler);
    return () => window.removeEventListener('keydown', escHandler);
  }, [onClose]);

  function handleOverlayClick(e) {
    if (e.target === overlayRef.current) onClose();
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }
    onSubmit({ title: title.trim(), subtitle: subtitle.trim() });
    onClose();
  }

  return (
    <div ref={overlayRef} onMouseDown={handleOverlayClick}
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h3 className="text-lg font-semibold mb-4">{mode === 'create' ? 'Create Item' : 'Edit Item'}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Title *</label>
            <input value={title} onChange={e => setTitle(e.target.value)}
              className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm mb-1">Subtitle</label>
            <input value={subtitle} onChange={e => setSubtitle(e.target.value)}
              className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose}
              className="border rounded px-3 py-2 text-sm hover:bg-gray-100">Cancel</button>
            <button type="submit"
              className="bg-blue-600 text-white rounded px-4 py-2 text-sm hover:bg-blue-700">
              {mode === 'create' ? 'Create' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
