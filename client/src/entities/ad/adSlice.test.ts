import { describe, it, expect } from 'vitest';
import { adsReducer, setPage, setFilters, resetFilters } from './adSlice';

describe('adsSlice reducers', () => {
  it('setPage changes page', () => {
    const state = adsReducer(undefined, setPage(3));
    expect(state.page).toBe(3);
  });

  it('setFilters merges filters and resets page to 1', () => {
    const state1 = adsReducer(undefined, setPage(5));
    const state2 = adsReducer(state1, setFilters({ search: 'iphone', minPrice: 1000 }));

    expect(state2.page).toBe(1);
    expect(state2.filters.search).toBe('iphone');
    expect(state2.filters.minPrice).toBe(1000);
    expect(state2.filters.sortBy).toBe('createdAt');
  });

  it('resetFilters returns filters to initial and page=1', () => {
    const state1 = adsReducer(
      undefined,
      setFilters({ search: 'test', status: ['approved'] as any }),
    );
    const state2 = adsReducer(state1, resetFilters());

    expect(state2.page).toBe(1);
    expect(state2.filters.search).toBeUndefined();
    expect(state2.filters.status).toBeUndefined();
    expect(state2.filters.sortBy).toBe('createdAt');
    expect(state2.filters.sortOrder).toBe('desc');
  });
});
