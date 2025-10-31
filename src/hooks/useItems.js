import { useEffect, useState, useCallback } from 'react';

const STORAGE_KEY = 'list_manager_items_v1';

export function useItems() {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = useCallback(({ title, subtitle }) => {
    const id = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2);
    const newItem = { id, title, subtitle: subtitle || '', createdAt: new Date().toISOString() };
    setItems(prev => [newItem, ...prev]);
  }, []);

  const updateItem = useCallback((id, data) => {
    setItems(prev => prev.map(it => it.id === id ? { ...it, ...data } : it));
  }, []);

  const removeItem = useCallback(id => {
    setItems(prev => prev.filter(it => it.id !== id));
  }, []);

  const clearAll = useCallback(() => setItems([]), []);

  return { items, addItem, updateItem, removeItem, clearAll };
}
