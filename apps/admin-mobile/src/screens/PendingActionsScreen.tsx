import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import {
  getPendingActions,
  OrderCard,
  LoadingView,
  StateView,
  mapPendingActionToCardModel,
} from '@clear-energy/shared';

export default function PendingActionsScreen() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['pending-actions', 'a-201'],
    queryFn: ({ signal }) => getPendingActions('a-201', signal),
  });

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

  const breachedCount = data.filter((a) => a.ageMinutes > a.slaMinutes).length;
  const cards = data.map(mapPendingActionToCardModel);

  return (
    <View style={styles.container}>
      <View style={styles.summaryHeader}>
        <Text style={styles.summaryCount}>{data.length}</Text>
        <Text style={styles.summaryLabel}>pending items</Text>
        {breachedCount > 0 && (
          <View style={styles.breachedPill}>
            <Text style={styles.breachedPillText}>{breachedCount} breached</Text>
          </View>
        )}
      </View>
      <FlatList
        data={cards}
        keyExtractor={(c) => c.key}
        renderItem={({ item }) => <OrderCard item={item} />}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    gap: 8,
  },
  summaryCount: { fontSize: 22, fontWeight: '700', color: '#0f172a' },
  summaryLabel: { fontSize: 14, color: '#64748b' },
  breachedPill: {
    marginLeft: 'auto',
    backgroundColor: '#dc26261A',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  breachedPillText: { fontSize: 11, fontWeight: '700', color: '#dc2626' },
  list: { paddingVertical: 12 },
});
