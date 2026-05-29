import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity, StatusBar, Platform, StyleSheet } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import {
  getOrders,
  OrderCard,
  LoadingView,
  StateView,
  mapOrderToCardModel,
} from '@clear-energy/shared';
import type { OrderStatus } from '@clear-energy/shared';

type FilterKey = 'all' | 'active' | 'delivered' | 'cancelled';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'delivered', label: 'Delivered' },
  { key: 'cancelled', label: 'Returns' },
];

const STATUS_GROUPS: Record<FilterKey, OrderStatus[]> = {
  all: [],
  active: ['placed', 'assigned', 'out_for_delivery'],
  delivered: ['delivered'],
  cancelled: ['cancelled', 'returned'],
};

export default function TodaysOrdersScreen() {
  const [filter, setFilter] = useState<FilterKey>('all');

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['orders', 'c-001'],
    queryFn: ({ signal }) => getOrders('c-001', signal),
  });

  const filtered = useMemo(() => {
    if (!data) return [];
    if (filter === 'all') return data;
    const allowed = STATUS_GROUPS[filter];
    return data.filter((o) => allowed.includes(o.status));
  }, [data, filter]);

  const cards = useMemo(() => filtered.map(mapOrderToCardModel), [filtered]);

  if (isLoading) return <LoadingView />;

  if (isError) {
    return (
      <StateView
        icon="⚠️"
        title="Failed to load orders"
        hint="Check your connection and try again"
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders</Text>
        <View style={styles.headerBadge}>
          <Text style={styles.headerBadgeText}>{data?.length ?? 0}</Text>
        </View>
      </View>

      {/* Filter chips */}
      <View style={styles.chipRow}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f.key}
            style={[styles.chip, filter === f.key && styles.chipActive]}
            onPress={() => setFilter(f.key)}
          >
            <Text style={[styles.chipText, filter === f.key && styles.chipTextActive]}>
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* List */}
      {cards.length === 0 ? (
        <StateView
          icon="📦"
          title="No orders here"
          hint={filter === 'all' ? 'Your orders will appear here' : 'Try a different filter'}
        />
      ) : (
        <FlatList
          data={cards}
          keyExtractor={(c) => c.key}
          renderItem={({ item }) => <OrderCard item={item} />}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const BRAND = '#0f766e';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 40) + 8 : 16,
    paddingBottom: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
  },
  headerBadge: {
    marginLeft: 10,
    backgroundColor: BRAND + '18',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 9999,
  },
  headerBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: BRAND,
  },
  // Chips
  chipRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 9999,
    backgroundColor: '#f1f5f9',
  },
  chipActive: {
    backgroundColor: BRAND,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
  },
  chipTextActive: {
    color: '#ffffff',
  },
  // List
  list: { paddingVertical: 8 },
});
