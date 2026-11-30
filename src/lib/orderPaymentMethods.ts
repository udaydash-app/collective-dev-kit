type OrderPayment = {
  payment_method?: string | null;
  payment_details?: unknown;
  payment_methods?: { label?: string | null; type?: string | null } | null;
  type?: string;
};

export function formatOrderPaymentMethods(order: OrderPayment): string {
  const methods = Array.isArray(order.payment_details)
    ? order.payment_details.flatMap((payment: unknown) => {
        if (!payment || typeof payment !== 'object') return [];
        const { method, amount } = payment as { method?: unknown; amount?: unknown };
        return typeof method === 'string' && method.trim() && Number(amount) > 0
          ? [method.trim()]
          : [];
      })
    : [];

  const labels = [...new Set(methods)].map(method =>
    method.replace(/_/g, ' ').replace(/\b\w/g, letter => letter.toUpperCase())
  );
  return labels.length > 0
    ? labels.join(' + ')
    : order.payment_method || order.payment_methods?.label || order.payment_methods?.type ||
      (order.type === 'online' ? 'Not set' : 'N/A');
}