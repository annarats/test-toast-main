import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ToastProvider, useToast } from './ToastContext';

const TestComponent = () => {
  const { addToast } = useToast();
  
  return (
    <button onClick={() => addToast({ message: 'Test', type: 'success' })}>
      Add Toast
    </button>
  );
};

describe('ToastContext - Anti-Spam', () => {
  it('не должен создавать дубликаты', () => {
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );

    const button = screen.getByText('Add Toast');
    
    fireEvent.click(button);
    fireEvent.click(button);
    fireEvent.click(button);

    const toasts = screen.getAllByText('Test');
    expect(toasts).toHaveLength(1);
  });
});