import React, { useEffect, useRef, useState } from 'react';
import type { Toast } from '../types/types';

interface ToastItemProps {
  toast: Toast;
  onRemove: (id: string) => void;
}

export const ToastItem: React.FC<ToastItemProps> = ({ toast, onRemove }) => {

  const [isPaused, setIsPaused] = useState(false);
  const timeLeft = useRef(toast.duration || 3000);
  const timeStart = useRef(Date.now());
  const timerId = useRef<number | null>(null);

  useEffect(() => {
    const startTimer = () => {
      timeStart.current = Date.now();

      timerId.current = window.setTimeout(() => {
        onRemove(toast.id)
      }, timeLeft.current)
    }

    const pauseTimer = () => {
      if(timerId.current !== null) {
        window.clearTimeout(timerId.current)
      }

      const elapsed = Date.now() - timeStart.current;
      timeLeft.current = Math.max(0, timeLeft.current - elapsed)
    }

    if(isPaused) {
      pauseTimer()
    } else {
      startTimer()
    }

    return () => {
      if(timerId.current !== null) {
        window.clearTimeout(timerId.current)
      }
    }
  }, [isPaused, toast.id, onRemove])

  return (
    <div 
      className={`toast toast-${toast.type}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <span>{toast.message}</span>
      <button onClick={() => onRemove(toast.id)}>x</button>
    </div>
  );
};