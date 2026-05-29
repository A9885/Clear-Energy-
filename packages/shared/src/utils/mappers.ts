import type { Order, TripStop, PendingAction, CardModel } from '../types';
import { formatPaise } from '../utils/formatPrice';

// ── Status colours ──
const ORDER_STATUS_COLORS: Record<string, string> = {
  placed: '#6366f1',
  assigned: '#2563eb',
  out_for_delivery: '#0f766e',
  delivered: '#16a34a',
  cancelled: '#dc2626',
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

const TRIP_STATUS_COLORS: Record<string, string> = {
  pending: '#d97706',
  active: '#0f766e',
  done: '#16a34a',
  skipped: '#6b7280',
};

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

// ── Mappers ──

export function mapOrderToCardModel(order: Order): CardModel {
  return {
    key: order.id,
    title: order.sku.name,
    subtitle: order.customerName,
    badge: {
      label: ORDER_STATUS_LABELS[order.status] ?? order.status,
      color: ORDER_STATUS_COLORS[order.status] ?? '#6b7280',
    },
    detail: formatPaise(order.amountPaise),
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
  };
}

function formatAge(minutes: number): string {
  if (minutes >= 60) {
    return `${Math.floor(minutes / 60)}h ${minutes % 60}m ago`;
  }
  return `${minutes}m ago`;
}

export function mapPendingActionToCardModel(action: PendingAction): CardModel {
  const isBreached = action.ageMinutes > action.slaMinutes;

  return {
    key: action.id,
    title: action.summary,
    subtitle: formatAge(action.ageMinutes),
    badge: {
      label: PRIORITY_LABELS[action.priority] ?? action.priority,
      color: PRIORITY_COLORS[action.priority] ?? '#6b7280',
    },
    detail: action.id,
    actionBadge: {
      label: action.action,
      color: CATEGORY_COLORS[action.category] ?? '#0f766e',
    },
    warning: isBreached ? '⚠ SLA breached' : undefined,
  };
}
