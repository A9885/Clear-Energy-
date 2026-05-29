import React, { useMemo } from 'react';
import { View, Text, FlatList, StatusBar, Platform, StyleSheet } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import {
  getTrips,
  OrderCard,
  LoadingView,
  StateView,
  mapTripToCardModel,
} from '@clear-energy/shared';

const BRAND = '#0f766e';

export default function TodaysTripScreen() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['trips', 'd-101'],
    queryFn: ({ signal }) => getTrips('d-101', signal),
  });

  const activeStop = data?.find((s) => s.status === 'active');
  const doneCount = data?.filter((s) => s.status === 'done').length ?? 0;
  const totalCount = data?.length ?? 0;
  const cards = useMemo(() => (data ?? []).map(mapTripToCardModel), [data]);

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

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Today's Route</Text>
        <View style={styles.stopsBadge}>
          <Text style={styles.stopsBadgeText}>{totalCount} stops</Text>
        </View>
      </View>

      {/* Map placeholder + ETA */}
      <View style={styles.mapArea}>
        {/* Decorative gradient route line */}
        <View style={styles.routeLine}>
          {Array.from({ length: totalCount }).map((_, i) => (
            <View key={i} style={styles.routeDotRow}>
              <View style={[
                styles.routeDot,
                i < doneCount && styles.routeDotDone,
                i === doneCount && styles.routeDotActive,
              ]} />
              {i < totalCount - 1 && (
                <View style={[
                  styles.routeConnector,
                  i < doneCount && styles.routeConnectorDone,
                ]} />
              )}
            </View>
          ))}
        </View>

        {/* Progress */}
        <View style={styles.progressArea}>
          <Text style={styles.progressText}>
            {doneCount}/{totalCount} completed
          </Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${(doneCount / totalCount) * 100}%` }]} />
          </View>
        </View>

        {/* ETA badge */}
        {activeStop && activeStop.etaMin != null && (
          <View style={styles.etaBadge}>
            <View style={styles.pulseDot} />
            <Text style={styles.etaLabel}>
              ETA next stop · <Text style={styles.etaValue}>{activeStop.etaMin} min</Text>
            </Text>
          </View>
        )}
      </View>

      {/* Stops list */}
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 40) + 8 : 16,
    paddingBottom: 12,
    backgroundColor: '#ffffff',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
  },
  stopsBadge: {
    marginLeft: 'auto',
    backgroundColor: BRAND + '18',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 9999,
  },
  stopsBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: BRAND,
  },
  // Map area
  mapArea: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  // Route visualization
  routeLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 0,
  },
  routeDotRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  routeDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#e2e8f0',
    borderWidth: 2,
    borderColor: '#cbd5e1',
  },
  routeDotDone: {
    backgroundColor: '#10b981',
    borderColor: '#059669',
  },
  routeDotActive: {
    backgroundColor: BRAND,
    borderColor: BRAND,
    width: 18,
    height: 18,
    borderRadius: 9,
  },
  routeConnector: {
    width: 28,
    height: 3,
    backgroundColor: '#e2e8f0',
    borderRadius: 2,
  },
  routeConnectorDone: {
    backgroundColor: '#10b981',
  },
  // Progress
  progressArea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#e2e8f0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#10b981',
    borderRadius: 3,
  },
  // ETA
  etaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: BRAND + '0D',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    gap: 8,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10b981',
  },
  etaLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1e293b',
  },
  etaValue: {
    color: BRAND,
    fontWeight: '800',
  },
  // List
  list: { paddingVertical: 8 },
});
