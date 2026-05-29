import { describe, it, expect } from 'vitest';
import { formatPaise } from './formatPrice';

describe('formatPaise', () => {
  it('formats 0 paise as ₹0', () => {
    expect(formatPaise(0)).toBe('₹0');
  });

  it('formats 100 paise as ₹1', () => {
    expect(formatPaise(100)).toBe('₹1');
  });

  it('formats 12345600 paise as ₹1,23,456', () => {
    expect(formatPaise(12345600)).toBe('₹1,23,456');
  });
});
