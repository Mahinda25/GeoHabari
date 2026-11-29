import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getEventTicketAnalytics } from '../src/lib/ticketing-store.js';

test('Ticket purchase analytics keep timelines isolated by event', () => {
  const store = {
    events: [
      { id: 'event-a', title: 'Event A' },
      { id: 'event-b', title: 'Event B' },
    ],
    ticket_types: [
      { id: 'type-a', event_id: 'event-a', name: 'General' },
      { id: 'type-b', event_id: 'event-b', name: 'General' },
    ],
    orders: [
      {
        id: 'order-a',
        event_id: 'event-a',
        ticket_type_id: 'type-a',
        status: 'paid',
        quantity: 2,
        created_at: '2026-11-20T10:00:00+03:00',
      },
      {
        id: 'order-b',
        event_id: 'event-b',
        ticket_type_id: 'type-b',
        status: 'paid',
        quantity: 1,
        created_at: '2026-11-21T10:00:00+03:00',
      },
    ],
    tickets: [
      { id: 'ticket-a', order_id: 'order-a', event_id: 'event-a', ticket_type_id: 'type-a', status: 'active', created_at: '2026-11-20T10:00:00+03:00' },
      { id: 'ticket-a-2', order_id: 'order-a', event_id: 'event-a', ticket_type_id: 'type-a', status: 'active', created_at: '2026-11-20T10:00:00+03:00' },
      { id: 'ticket-b', order_id: 'order-b', event_id: 'event-b', ticket_type_id: 'type-b', status: 'active', created_at: '2026-11-21T10:00:00+03:00' },
    ],
  };

  const analytics = getEventTicketAnalytics(store);
  const eventA = analytics.find((event) => event.eventId === 'event-a');
  const eventB = analytics.find((event) => event.eventId === 'event-b');

  assert.deepEqual(eventA.timeline, [
    { date: '2026-11-20', count: 2 },
  ]);
  assert.deepEqual(eventB.timeline, [
    { date: '2026-11-21', count: 1 },
  ]);
});
