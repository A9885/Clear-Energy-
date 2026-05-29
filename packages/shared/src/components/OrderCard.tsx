import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { CardModel } from '../types';

interface OrderCardProps {
  item: CardModel;
}

/**
 * A single reusable card component that renders any API entity
 * mapped to a CardModel. This keeps the component "dumb" — all
 * business-specific logic lives in the mapper functions.
 */
export function OrderCard({ item }: OrderCardProps) {
  const highlightStyle = item.isHighlighted
    ? { borderColor: item.badge.color, borderWidth: 2 }
    : undefined;

  return (
    <View style={[styles.card, highlightStyle]}>
      {/* Row: leading indicator + content + detail */}
      <View style={styles.row}>
        {item.leadingIndicator && (
          <View style={[styles.seqBadge, { backgroundColor: item.leadingIndicator.color }]}>
            <Text style={styles.seqText}>{item.leadingIndicator.label}</Text>
          </View>
        )}

        <View style={item.leadingIndicator ? styles.contentWithLeading : styles.content}>
          {/* subtitle sits above title (order ID, address, age) */}
          <Text style={styles.subtitle} numberOfLines={1}>{item.subtitle}</Text>
          <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        </View>

        {item.detail !== '' && (
          <Text style={styles.detail}>{item.detail}</Text>
        )}
      </View>

      {/* Bottom row: badge + optional action */}
      <View style={styles.bottomRow}>
        <View style={[styles.badge, { backgroundColor: item.badge.color + '18' }]}>
          <Text style={[styles.badgeText, { color: item.badge.color }]}>
            {item.badge.label}
          </Text>
        </View>

        {item.actionBadge && (
          <View style={[styles.actionChip, { backgroundColor: item.actionBadge.color }]}>
            <Text style={styles.actionText}>{item.actionBadge.label}</Text>
          </View>
        )}
      </View>

      {/* SLA warning */}
      {item.warning && (
        <Text style={styles.warning}>⚠ {item.warning}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    // subtle shadow for depth
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  content: {
    flex: 1,
  },
  contentWithLeading: {
    flex: 1,
    marginLeft: 12,
  },
  subtitle: {
    fontSize: 11,
    fontWeight: '600',
    fontFamily: 'monospace',
    color: '#94a3b8',
    marginBottom: 2,
    letterSpacing: 0.3,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
    lineHeight: 20,
  },
  detail: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748b',
    marginLeft: 10,
  },
  // Seq badge (driver)
  seqBadge: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seqText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#ffffff',
  },
  // Bottom row
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  actionChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  actionText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#ffffff',
    textTransform: 'capitalize',
  },
  warning: {
    fontSize: 11,
    fontWeight: '600',
    color: '#dc2626',
    marginTop: 8,
  },
});
