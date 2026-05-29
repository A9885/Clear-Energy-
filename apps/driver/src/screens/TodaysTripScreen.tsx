import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import {
  getTrips,
  OrderCard,
  LoadingView,
  StateView,
  mapTripToCardModel,
} from '@clear-energy/shared';

export default function TodaysTripScreen() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['trips', 'd-101'],
    queryFn: ({ signal }) => getTrips('d-101', signal),
  });

  if (isLoading) return <LoadingView />;

  if (isError) {
    return (
      <StateView
        icon="⚠️"
        title="Failed to load trips"
        hint="Check your connection and try again"
        onRetry={() => refetch()}
      />
    );
  }

  if (!data || data.length === 0) {
    return (
      <StateView
        icon="🚛"
        title="No trips assigned today"
        hint="Check back when dispatch assigns your route"
      />
    );
  }

  const activeStop = data.find((s) => s.status === 'active');
  const cards = data.map(mapTripToCardModel);

  return (
    <View style={styles.container}>
      {activeStop && activeStop.etaMin != null && (
        <View style={styles.etaHeader}>
          <View style={styles.pulseDot} />
          <Text style={styles.etaHeaderText}>
            Next stop · <Text style={styles.etaHighlight}>{activeStop.etaMin} min</Text>
          </Text>
        </View>
      )}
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
