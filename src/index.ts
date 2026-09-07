export interface OrderStatus {
  value: 'pending' | 'paid' | 'shipped' | 'cancelled';
  updatedAt: string;
}

export interface Order {
  id: string;
  status: OrderStatus;
  total: number;
  currency: string;
}

const ORDERS: Order[] = [
  { id: 'ord_1001', status: { value: 'paid', updatedAt: '2026-09-01T14:32:00Z' }, total: 4999, currency: 'usd' },
  { id: 'ord_1002', status: { value: 'pending', updatedAt: '2026-09-02T09:05:00Z' }, total: 1200, currency: 'usd' },
  { id: 'ord_1003', status: { value: 'shipped', updatedAt: '2026-09-03T17:48:00Z' }, total: 8899, currency: 'usd' },
];

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const match = url.pathname.match(/^\/orders\/([\w-]+)$/);

    if (!match) {
      return new Response(JSON.stringify({ error: 'Not found' }), { status: 404 });
    }

    const order = ORDERS.find((o) => o.id === match[1]);

    if (!order) {
      return new Response(JSON.stringify({ error: 'Order not found' }), { status: 404 });
    }

    return new Response(JSON.stringify(order), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  },
};
