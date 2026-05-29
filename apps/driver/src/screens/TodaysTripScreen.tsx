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
import { getTrips, OrderCard } from '@clear-energy/shared';

export default function TodaysTripScreen() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['trips', 'd-101'],
    queryFn: ({ signal }) => getTrips('d-101', signal),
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
        <Text style={styles.error}>Failed to load trips</Text>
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
        <Text style={styles.emptyIcon}>🚛</Text>
        <Text style={styles.empty}>No trips assigned today</Text>
        <Text style={styles.emptyHint}>Check back when dispatch assigns your route</Text>
      </View>
    );
  }

  const activeStop = data.find((s) => s.status === 'active');

  return (
    <View style={styles.container}>
      {/* ETA badge header */}
      {activeStop && activeStop.etaMin != null && (
        <View style={styles.etaHeader}>
          <View style={styles.pulseDot} />
          <Text style={styles.etaHeaderText}>
            ETA next stop · <Text style={styles.etaHighlight}>{activeStop.etaMin} min</Text>
          </Text>
        </View>
      )}
      <FlatList
        data={data}
        keyExtractor={(i) => i.orderId}
        renderItem={({ item }) => <OrderCard mode="driver" item={item} />}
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
  // ETA header badge
  etaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    gap: 8,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10b981',
  },
  etaHeaderText: { fontSize: 13, fontWeight: '600', color: '#1e293b' },
  etaHighlight: { color: '#0f766e', fontWeight: '700' },
  list: { paddingVertical: 12 },
});
