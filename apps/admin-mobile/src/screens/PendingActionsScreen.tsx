import React, { useMemo } from 'react';
import { View, Text, FlatList, StatusBar, Platform, StyleSheet } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import {
  getPendingActions,
  OrderCard,
  LoadingView,
  StateView,
  mapPendingActionToCardModel,
} from '@clear-energy/shared';

const BRAND = '#0f766e';

export default function PendingActionsScreen() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['pending-actions', 'a-201'],
    queryFn: ({ signal }) => getPendingActions('a-201', signal),
  });

  const stats = useMemo(() => {
    if (!data) return { total: 0, breached: 0, categories: 0 };
    const categories = new Set(data.map((a) => a.category));
    const breached = data.filter((a) => a.ageMinutes > a.slaMinutes).length;
    return { total: data.length, breached, categories: categories.size };
  }, [data]);

  const cards = useMemo(() => (data ?? []).map(mapPendingActionToCardModel), [data]);

  if (isLoading) return <LoadingView />;

  if (isError) {
    return (
      <StateView
        icon="⚠️"
        title="Failed to load actions"
        hint="Check your connection and try again"
        onRetry={() => refetch()}
      />
    );
  }

  if (!data || data.length === 0) {
    return (
      <StateView
        icon="✅"
        title="All caught up!"
        hint="No pending actions right now"
      />
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={BRAND} />
      {/* Gradient-style header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerIcon}>⚡</Text>
          <Text style={styles.headerTitle}>Pending Actions</Text>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{stats.total}</Text>
            <Text style={styles.statLabel}>items</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{stats.categories}</Text>
            <Text style={styles.statLabel}>categories</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, stats.breached > 0 && styles.statDanger]}>
              {stats.breached}
            </Text>
            <Text style={styles.statLabel}>breached</Text>
          </View>
        </View>

        {stats.breached > 0 && (
          <View style={styles.breachedBanner}>
            <Text style={styles.breachedText}>
              ⚠ {stats.breached} item{stats.breached > 1 ? 's' : ''} past SLA — needs immediate action
            </Text>
          </View>
        )}
      </View>

      {/* List */}
      <FlatList
        data={cards}
        keyExtractor={(c) => c.key}
        renderItem={({ item }) => <OrderCard item={item} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  // Header
  header: {
    backgroundColor: BRAND,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 40) + 8 : 16,
    paddingBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  headerIcon: { fontSize: 18 },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#ffffff',
  },
  // Stats
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 10,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: '#ffffff',
  },
  statDanger: {
    color: '#fca5a5',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  // Breached banner
  breachedBanner: {
    marginTop: 12,
    backgroundColor: 'rgba(239,68,68,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  breachedText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fecaca',
    textAlign: 'center',
  },
  // List
  list: { paddingVertical: 8 },
});
