import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { Order, TripStop, PendingAction } from '../types';
import { formatPaise } from '../utils/formatPrice';

type OrderCardProps =
  | { mode: 'customer'; item: Order }
  | { mode: 'driver'; item: TripStop }
  | { mode: 'admin'; item: PendingAction };

// ── Customer: Order status colours ──
const STATUS_COLORS: Record<string, string> = {
  placed: '#6366f1',
  assigned: '#2563eb',
  out_for_delivery: '#0f766e',
  delivered: '#16a34a',
  cancelled: '#dc2626',
  returned: '#9333ea',
};

const STATUS_LABELS: Record<string, string> = {
  placed: 'Placed',
  assigned: 'Assigned',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
  returned: 'Returned',
};

// ── Driver: TripStop status colours ──
const TRIP_COLORS: Record<string, string> = {
  pending: '#d97706',
  active: '#0f766e',
  done: '#16a34a',
  skipped: '#6b7280',
};

// ── Admin: Priority colours ──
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

// ── Category display colours (admin) ──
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

export function OrderCard(props: OrderCardProps) {
  const { mode, item } = props;

  return (
    <View style={styles.card}>
      {/* ── CUSTOMER MODE ── */}
      {mode === 'customer' && (
        <>
          <View style={styles.row}>
            <Text style={styles.id}>{item.id}</Text>
            <Text style={styles.amount}>{formatPaise(item.amountPaise)}</Text>
          </View>
          <Text style={styles.name}>{item.sku.name}</Text>
          <Text style={styles.subtitle}>{item.customerName}</Text>
          <View
            style={[
              styles.badge,
              { backgroundColor: (STATUS_COLORS[item.status] ?? '#6b7280') + '1A' },
            ]}
          >
            <Text
              style={[styles.badgeText, { color: STATUS_COLORS[item.status] ?? '#6b7280' }]}
            >
              {STATUS_LABELS[item.status] ?? item.status}
            </Text>
          </View>
        </>
      )}

      {/* ── DRIVER MODE ── */}
      {mode === 'driver' && (
        <>
          <View style={styles.row}>
            <View style={[styles.seqBadge, { backgroundColor: TRIP_COLORS[item.status] ?? '#6b7280' }]}>
              <Text style={styles.seqText}>
                {item.status === 'done' ? '✓' : item.seq}
              </Text>
            </View>
            <View style={styles.flex1}>
              <Text style={styles.id}>{item.orderId}</Text>
              <Text style={styles.name}>{item.customerName} · {item.sku}</Text>
            </View>
            {item.etaMin != null && (
              <View style={styles.etaBadge}>
                <Text style={styles.etaText}>{item.etaMin}m</Text>
              </View>
            )}
          </View>
          <Text style={styles.address} numberOfLines={2}>{item.address}</Text>
        </>
      )}

      {/* ── ADMIN MODE ── */}
      {mode === 'admin' && (
        <>
          <View style={styles.row}>
            <Text style={[styles.id, { color: CATEGORY_COLORS[item.category] ?? '#6b7280' }]}>
              {item.id}
            </Text>
            <View
              style={[
                styles.badge,
                { backgroundColor: (PRIORITY_COLORS[item.priority] ?? '#6b7280') + '1A', marginBottom: 0 },
              ]}
            >
              <Text
                style={[styles.badgeText, { color: PRIORITY_COLORS[item.priority] ?? '#6b7280' }]}
              >
                {PRIORITY_LABELS[item.priority] ?? item.priority}
              </Text>
            </View>
          </View>
          <Text style={styles.name} numberOfLines={2}>{item.summary}</Text>
          <View style={styles.row}>
            <Text style={styles.age}>
              {item.ageMinutes >= 60
                ? `${Math.floor(item.ageMinutes / 60)}h ${item.ageMinutes % 60}m ago`
                : `${item.ageMinutes}m ago`}
            </Text>
            <View style={[styles.actionChip, { backgroundColor: CATEGORY_COLORS[item.category] ?? '#0f766e' }]}>
              <Text style={styles.actionText}>{item.action}</Text>
            </View>
          </View>
          {item.ageMinutes > item.slaMinutes && (
            <Text style={styles.breached}>⚠ SLA breached</Text>
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  flex1: {
    flex: 1,
    marginLeft: 10,
  },
  id: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
    fontFamily: 'monospace',
  },
  amount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: '#64748b',
    marginBottom: 6,
  },
  address: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 18,
  },
  // Driver: sequence number circle
  seqBadge: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seqText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#ffffff',
  },
  // Driver: ETA pill
  etaBadge: {
    backgroundColor: '#0f766e1A',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  etaText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0f766e',
  },
  // Shared badge (status / priority)
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    marginBottom: 8,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  // Admin: age text
  age: {
    fontSize: 11,
    color: '#94a3b8',
  },
  // Admin: action button chip
  actionChip: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
  },
  actionText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#ffffff',
    textTransform: 'capitalize',
  },
  // Admin: SLA breached warning
  breached: {
    fontSize: 11,
    fontWeight: '700',
    color: '#dc2626',
    marginTop: 4,
  },
});
