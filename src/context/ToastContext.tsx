import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Toast } from '../types/types';
import { ToastItem } from '../components/ToastItem';

interface ToastContextType {
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  resetToastTimer: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
    setToasts(prev => {
      const existing = prev.find(t => t.message === toast.message && t.type === toast.type);

      if (existing) {
        return prev.map(t =>
          t.id === existing.id
            ? { ...t, id: crypto.randomUUID() }
            : t
        );
      }

      return [
        ...prev,
        {
          ...toast,
          id: crypto.randomUUID(),
          duration: toast.duration || 3000,
        },
      ];
    });
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const resetToastTimer = useCallback((id: string) => {
    setToasts(prev =>
      prev.map(t =>
        t.id === id
          ? { ...t, id: crypto.randomUUID() }
          : t
      )
    );
  }, []);

  return (
   <ToastContext.Provider value={{ addToast, removeToast, resetToastTimer }}>
      {children}
      <div className="toast-list">
        {toasts.map(toast => (
          <ToastItem
            key={toast.id}
            toast={toast}
            onRemove={removeToast}
          />
        ))}
      </div>
   </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
};