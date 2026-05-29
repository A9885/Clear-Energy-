import type { Order, TripStop, PendingAction, CardModel } from '../types';
import { formatPaise } from '../utils/formatPrice';

/*
 * Each mapper normalises a different backend shape into a shared CardModel
 * that OrderCard can render without knowing the source entity.
 *
 * Colour choices follow the reference mockups:
 *   customer → emerald active, slate delivered, rose cancelled
 *   driver   → seq-badge coloured by stop status
 *   admin    → category-coloured IDs, priority chips
 */

// ── Order status ──

const ORDER_STATUS_COLORS: Record<string, string> = {
  placed: '#6366f1',
  assigned: '#2563eb',
  out_for_delivery: '#0f766e',
  delivered: '#64748b',
  cancelled: '#e11d48',
  returned: '#9333ea',
};

const ORDER_STATUS_LABELS: Record<string, string> = {
  placed: 'Placed',
  assigned: 'Assigned',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
  returned: 'Returned',
};

// ── Trip stop status ──

const TRIP_STATUS_COLORS: Record<string, string> = {
  pending: '#94a3b8',
  active: '#0f766e',
  done: '#10b981',
  skipped: '#6b7280',
};

// ── Admin priority ──

const PRIORITY_COLORS: Record<string, string> = {
  low: '#16a34a',
  med: '#d97706',
  high: '#dc2626',
  breached: '#991b1b',
};

const PRIORITY_LABELS: Record<string, string> = {
  low: 'Low',
  med: 'Medium',
  high: 'High',
  breached: '⚠ Breached',
};

// ── Admin category ──

const CATEGORY_COLORS: Record<string, string> = {
  cash: '#059669',
  mi_empty: '#d97706',
  mi_full: '#2563eb',
  prior_delivery: '#0284c7',
  unassigned: '#7c3aed',
  verification: '#c026d3',
  branch_assign: '#0891b2',
  kyc: '#e11d48',
};

// ── Helpers ──

/** e.g. "2026-05-23T03:42:00Z" → "23 May" */
function formatRelativeDate(iso: string): string {
  const d = new Date(iso);
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${d.getDate()} ${months[d.getMonth()] ?? ''}`;
}

function formatAge(minutes: number): string {
  if (minutes >= 1440) return `${Math.floor(minutes / 60)}h`;
  if (minutes >= 60) return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
  return `${minutes}m`;
}

// ── Mappers ──

export function mapOrderToCardModel(order: Order): CardModel {
  return {
    key: order.id,
    title: order.sku.name,
    subtitle: order.id,
    badge: {
      label: ORDER_STATUS_LABELS[order.status] ?? order.status,
      color: ORDER_STATUS_COLORS[order.status] ?? '#6b7280',
    },
    detail: formatRelativeDate(order.placedAt),
    // highlight active orders
    isHighlighted: order.status === 'out_for_delivery',
  };
}

export function mapTripToCardModel(stop: TripStop): CardModel {
  return {
    key: stop.orderId,
    title: `${stop.customerName} · ${stop.sku}`,
    subtitle: stop.address,
    badge: {
      label: stop.status,
      color: TRIP_STATUS_COLORS[stop.status] ?? '#6b7280',
    },
    detail: stop.etaMin != null ? `${stop.etaMin}m` : '',
    leadingIndicator: {
      label: stop.status === 'done' ? '✓' : String(stop.seq),
      color: TRIP_STATUS_COLORS[stop.status] ?? '#6b7280',
    },
    // active stop gets a highlighted border per mockup
    isHighlighted: stop.status === 'active',
  };
}

export function mapPendingActionToCardModel(action: PendingAction): CardModel {
  const breached = action.ageMinutes > action.slaMinutes;

  return {
    key: action.id,
    title: action.summary,
    subtitle: `${formatAge(action.ageMinutes)} ago`,
    badge: {
      label: PRIORITY_LABELS[action.priority] ?? action.priority,
      color: PRIORITY_COLORS[action.priority] ?? '#6b7280',
    },
    detail: action.id,
    actionBadge: {
      label: action.action,
      color: CATEGORY_COLORS[action.category] ?? '#0f766e',
    },
    warning: breached ? `SLA breached (${formatAge(action.ageMinutes)} / ${formatAge(action.slaMinutes)})` : undefined,
    isHighlighted: breached,
  };
}
