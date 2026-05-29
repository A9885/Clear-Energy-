import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { CardModel } from '../types';

interface OrderCardProps {
  item: CardModel;
}

export function OrderCard({ item }: OrderCardProps) {
  return (
    <View style={styles.card}>
      {/* Top row: leading indicator (optional) + title area + detail */}
      <View style={styles.row}>
        {item.leadingIndicator && (
          <View style={[styles.seqBadge, { backgroundColor: item.leadingIndicator.color }]}>
            <Text style={styles.seqText}>{item.leadingIndicator.label}</Text>
          </View>
        )}
        <View style={item.leadingIndicator ? styles.flex1 : styles.flex1NoMargin}>
          <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
          <Text style={styles.subtitle} numberOfLines={1}>{item.subtitle}</Text>
        </View>
        {item.detail !== '' && (
          <Text style={styles.detail}>{item.detail}</Text>
        )}
      </View>

      {/* Badge row: status/priority badge + optional action chip */}
      <View style={styles.badgeRow}>
        <View style={[styles.badge, { backgroundColor: item.badge.color + '1A' }]}>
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

      {/* Warning (SLA breach) */}
      {item.warning && (
        <Text style={styles.warning}>{item.warning}</Text>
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
    alignItems: 'center',
    marginBottom: 8,
  },
  flex1: {
    flex: 1,
    marginLeft: 10,
  },
  flex1NoMargin: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 13,
    color: '#64748b',
  },
  detail: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
    marginLeft: 8,
  },
  // Leading indicator (driver seq number)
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
  // Badge row
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  // Action chip (admin)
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
  // Warning
  warning: {
    fontSize: 11,
    fontWeight: '700',
    color: '#dc2626',
    marginTop: 6,
  },
});
