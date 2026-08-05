import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { TodoFilters } from '@/features/todo/components/TodoFilters';
import { todoReducer } from '@/features/todo/todo.slice';

// Helper to create a test Redux store with initial state
const createTestStore = (initialState = {}) => configureStore({
  reducer: { todo: todoReducer },
  preloadedState: { todo: { filter: 'all', editingId: null, ...initialState } },
});

/**
 * Tests for the TodoFilters component.
 * Renders filter buttons and dispatches filter changes to Redux store.
 */
describe('TodoFilters', () => {
  // Should render all, active, and completed filter buttons
  it('should render all filter buttons', () => {
    const store = createTestStore();
    render(
      <Provider store={store}>
        <TodoFilters />
      </Provider>
    );
    expect(screen.getByText('all')).toBeInTheDocument();
    expect(screen.getByText('active')).toBeInTheDocument();
    expect(screen.getByText('completed')).toBeInTheDocument();
  });

  // Should update Redux store filter state when a filter button is clicked
  it('should dispatch setFilter on click', () => {
    const store = createTestStore();
    render(
      <Provider store={store}>
        <TodoFilters />
      </Provider>
    );
    fireEvent.click(screen.getByText('active'));
    expect(store.getState().todo.filter).toBe('active');
  });
});
