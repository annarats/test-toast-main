import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ToastItem } from './ToastItem';
import type { Toast } from '../types/types';

describe('ToastItem - Smart Timer', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('должен автоматически удаляться через duration', () => {
    const mockRemove = vi.fn();
    const toast: Toast = {
      id: '1',
      message: 'Test Toast',
      type: 'info',
      duration: 1000,
    };

    render(<ToastItem toast={toast} onRemove={mockRemove} />);

    expect(screen.getByText('Test Toast')).toBeInTheDocument();

    vi.advanceTimersByTime(1000);

    expect(mockRemove).toHaveBeenCalledWith('1');
  });

  it('должен останавливать таймер при наведении мыши', () => {
    const mockRemove = vi.fn();
    const toast: Toast = {
      id: '2',
      message: 'Hover Test',
      type: 'success',
      duration: 2000,
    };

    render(<ToastItem toast={toast} onRemove={mockRemove} />);

    const toastElement = screen.getByText('Hover Test').parentElement!;

    vi.advanceTimersByTime(500);
    fireEvent.mouseEnter(toastElement);

    vi.advanceTimersByTime(2000);

    expect(mockRemove).not.toHaveBeenCalled();
    expect(screen.getByText('Hover Test')).toBeInTheDocument();
  });

  it('должен продолжить таймер после убирания мыши', () => {
    const mockRemove = vi.fn();
    const toast: Toast = {
      id: '3',
      message: 'Resume Test',
      type: 'warning',
      duration: 2000,
    };

    render(<ToastItem toast={toast} onRemove={mockRemove} />);
    const toastElement = screen.getByText('Resume Test').parentElement!;

    vi.advanceTimersByTime(1000);

    fireEvent.mouseEnter(toastElement);
    vi.advanceTimersByTime(500);

    fireEvent.mouseLeave(toastElement);

    vi.advanceTimersByTime(1000);

    expect(mockRemove).toHaveBeenCalledWith('3');
  });
});