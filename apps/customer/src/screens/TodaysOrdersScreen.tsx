import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import {
  getOrders,
  OrderCard,
  LoadingView,
  StateView,
  mapOrderToCardModel,
} from '@clear-energy/shared';

export default function TodaysOrdersScreen() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['orders', 'c-001'],
    queryFn: ({ signal }) => getOrders('c-001', signal),
  });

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

  if (!data || data.length === 0) {
    return (
      <StateView
        icon="📦"
        title="No orders yet"
        hint="Your orders will appear here"
      />
    );
  }

  const cards = data.map(mapOrderToCardModel);

  return (
    <FlatList
      data={cards}
      keyExtractor={(c) => c.key}
      renderItem={({ item }) => <OrderCard item={item} />}
      contentContainerStyle={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: { paddingVertical: 12, backgroundColor: '#f8fafc' },
});
