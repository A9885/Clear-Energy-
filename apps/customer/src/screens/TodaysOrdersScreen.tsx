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
import { getOrders, OrderCard } from '@clear-energy/shared';

export default function TodaysOrdersScreen() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['orders', 'c-001'],
    queryFn: ({ signal }) => getOrders('c-001', signal),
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
        <Text style={styles.error}>Failed to load orders</Text>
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
        <Text style={styles.emptyIcon}>📦</Text>
        <Text style={styles.empty}>No orders yet</Text>
        <Text style={styles.emptyHint}>Your orders will appear here</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(i) => i.id}
      renderItem={({ item }) => <OrderCard mode="customer" item={item} />}
      contentContainerStyle={styles.list}
    />
  );
}

const styles = StyleSheet.create({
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
  list: { paddingVertical: 12, backgroundColor: '#f8fafc' },
});
