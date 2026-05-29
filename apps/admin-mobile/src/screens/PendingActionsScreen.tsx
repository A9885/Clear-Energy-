import React from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { getPendingActions, OrderCard } from '@clear-energy/shared';

export default function PendingActionsScreen() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['pending-actions', 'a-201'],
    queryFn: ({ signal }) => getPendingActions('a-201', signal),
  });

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0f766e" />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.error}>Failed to load actions</Text>
        <Text style={styles.errorHint}>Check your connection and try again</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={() => refetch()}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!data || data.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyIcon}>✅</Text>
        <Text style={styles.empty}>All caught up!</Text>
        <Text style={styles.emptyHint}>No pending actions right now</Text>
      </View>
    );
  }

  const breachedCount = data.filter((a) => a.ageMinutes > a.slaMinutes).length;

  return (
    <View style={styles.container}>
      {/* Summary header */}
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
        data={data}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => <OrderCard mode="admin" item={item} />}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#f8fafc',
  },
  errorIcon: { fontSize: 32, marginBottom: 12 },
  error: { color: '#dc2626', fontSize: 16, fontWeight: '600' },
  errorHint: { color: '#94a3b8', fontSize: 13, marginTop: 4 },
  retryBtn: {
    marginTop: 16,
    backgroundColor: '#0f766e',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  emptyIcon: { fontSize: 40, marginBottom: 12 },
  empty: { color: '#1e293b', fontSize: 16, fontWeight: '600' },
  emptyHint: { color: '#94a3b8', fontSize: 13, marginTop: 4 },
  // Summary header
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
