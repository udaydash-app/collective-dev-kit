import { describe, expect, it } from 'vitest';
import { formatOrderPaymentMethods } from '@/lib/orderPaymentMethods';

describe('order payment methods', () => {
  it('includes every funded method in a split payment', () => {
    expect(formatOrderPaymentMethods({
      payment_method: 'cash',
      payment_details: [
        { method: 'cash', amount: 2000 },
        { method: 'mobile_money', amount: 3000 },
        { method: 'credit', amount: 1000 },
      ],
    })).toBe('Cash + Mobile Money + Credit');
  });

  it('omits unused methods and lists repeated methods only once', () => {
    expect(formatOrderPaymentMethods({ payment_details: [
      { method: 'cash', amount: 2000 },
      { method: 'cash', amount: 1000 },
      { method: 'mobile_money', amount: 0 },
    ] })).toBe('Cash');
  });

  it('preserves the fallback for older and online orders', () => {
    expect(formatOrderPaymentMethods({ payment_method: 'cash' })).toBe('cash');
    expect(formatOrderPaymentMethods({ type: 'online', payment_methods: { label: 'Wave' } })).toBe('Wave');
  });
});