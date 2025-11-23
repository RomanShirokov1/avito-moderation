import { describe, it, expect } from 'vitest';
import { statsReducer, setPeriod } from './statsSlice';

describe('statsSlice reducers', () => {
  it('setPeriod updates period', () => {
    const state = statsReducer(undefined, setPeriod('month'));
    expect(state.period).toBe('month');
  });

  it('initial period is week', () => {
    const state = statsReducer(undefined, { type: 'unknown' });
    expect(state.period).toBe('week');
  });
});
