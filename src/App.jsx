import React, { useState } from 'react';
import { useItems } from './hooks/useItems';
import ItemList from './components/ItemList';
import ModalForm from './components/ModalForm';
import ConfirmDialog from './components/ConfirmDialog';

export default function App() {
  const { items, addItem, updateItem, removeItem, clearAll } = useItems();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const handleCreate = () => { setModalMode('create'); setEditing(null); setModalOpen(true); };
  const handleEdit = item => { setModalMode('edit'); setEditing(item); setModalOpen(true); };
  const handleDelete = item => setConfirmDelete(item);

  const submit = data => {
    if (modalMode === 'create') addItem(data);
    else if (editing) updateItem(editing.id, data);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">List Manager</h1>
          <div className="flex gap-2">
            <button onClick={handleCreate} className="bg-blue-600 text-white rounded px-4 py-2">Create</button>
            <button onClick={() => { if (confirm('Clear all items?')) clearAll(); }}
              className="border rounded px-4 py-2 hover:bg-gray-100">Clear All</button>
          </div>
        </header>
        <ItemList items={items} onEdit={handleEdit} onDelete={handleDelete} />
      </div>

      {modalOpen && (
        <ModalForm
          mode={modalMode}
          initial={modalMode === 'edit' ? editing : null}
          onClose={() => setModalOpen(false)}
          onSubmit={submit}
        />
      )}

      <ConfirmDialog
        open={!!confirmDelete}
        title="Delete Item"
        description={confirmDelete ? `Delete "${confirmDelete.title}"?` : ''}
        onCancel={() => setConfirmDelete(null)}
        onConfirm={() => { removeItem(confirmDelete.id); setConfirmDelete(null); }}
      />
    </div>
  );
}
