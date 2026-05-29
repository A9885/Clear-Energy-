import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { CardModel } from '../types';

interface OrderCardProps {
  item: CardModel;
}

export function OrderCard({ item }: OrderCardProps) {
  const highlighted = item.isHighlighted ?? false;
  const borderColor = highlighted ? item.badge.color : '#f1f5f9';

  return (
    <View style={[styles.card, { borderColor, borderWidth: highlighted ? 2 : 1 }]}>
      <View style={styles.row}>
        {/* Leading indicator (driver seq number) */}
        {item.leadingIndicator && (
          <View style={[styles.seqBadge, { backgroundColor: item.leadingIndicator.color }]}>
            <Text style={styles.seqText}>{item.leadingIndicator.label}</Text>
          </View>
        )}

        {/* Main content */}
        <View style={item.leadingIndicator ? styles.contentIndented : styles.content}>
          <Text style={styles.idText}>{item.subtitle}</Text>
          <Text style={styles.titleText} numberOfLines={2}>{item.title}</Text>
        </View>

        {/* Right detail */}
        {item.detail !== '' && (
          <View style={styles.detailWrap}>
            <Text style={[
              styles.detailText,
              highlighted && { color: item.badge.color, fontWeight: '800' },
            ]}>
              {item.detail}
            </Text>
          </View>
        )}
      </View>

      {/* Status + Action row */}
      <View style={styles.footer}>
        <View style={[styles.statusPill, { backgroundColor: item.badge.color + '14' }]}>
          <View style={[styles.statusDot, { backgroundColor: item.badge.color }]} />
          <Text style={[styles.statusLabel, { color: item.badge.color }]}>
            {item.badge.label}
          </Text>
        </View>

        {item.actionBadge && (
          <View style={[styles.actionBtn, { backgroundColor: item.actionBadge.color }]}>
            <Text style={styles.actionLabel}>{item.actionBadge.label}</Text>
          </View>
        )}

        {highlighted && !item.actionBadge && (
          <View style={[styles.actionBtn, { backgroundColor: item.badge.color }]}>
            <Text style={styles.actionLabel}>
              {item.leadingIndicator ? 'Open' : 'Track'}
            </Text>
          </View>
        )}
      </View>

      {/* SLA breach warning */}
      {item.warning && (
        <View style={styles.warningRow}>
          <Text style={styles.warningText}>⚠ {item.warning}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 5,
    shadowColor: '#334155',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  content: { flex: 1 },
  contentIndented: { flex: 1, marginLeft: 14 },
  idText: {
    fontSize: 11,
    fontWeight: '700',
    fontFamily: 'monospace',
    color: '#94a3b8',
    letterSpacing: 0.5,
    marginBottom: 3,
  },
  titleText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    lineHeight: 21,
  },
  detailWrap: { marginLeft: 12 },
  detailText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748b',
  },
  // Seq badge
  seqBadge: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seqText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#ffffff',
  },
  // Footer
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9999,
    gap: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  actionBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 10,
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#ffffff',
    textTransform: 'capitalize',
  },
  // Warning
  warningRow: {
    marginTop: 10,
    backgroundColor: '#fef2f2',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  warningText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#dc2626',
  },
});
