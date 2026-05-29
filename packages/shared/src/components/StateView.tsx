import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';

interface StateViewProps {
  icon: string;
  title: string;
  hint?: string;
  onRetry?: () => void;
}

/** Shared full-screen state view for loading, error, and empty states. */
export function StateView({ icon, title, hint, onRetry }: StateViewProps) {
  return (
    <View style={styles.center}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.title}>{title}</Text>
      {hint && <Text style={styles.hint}>{hint}</Text>}
      {onRetry && (
        <TouchableOpacity style={styles.retryBtn} onPress={onRetry}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

/** Centred loading spinner. */
export function LoadingView() {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#0f766e" />
    </View>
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
  icon: { fontSize: 40, marginBottom: 12 },
  title: { color: '#1e293b', fontSize: 16, fontWeight: '600' },
  hint: { color: '#94a3b8', fontSize: 13, marginTop: 4, textAlign: 'center' },
  retryBtn: {
    marginTop: 16,
    backgroundColor: '#0f766e',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryText: { color: '#fff', fontWeight: '600', fontSize: 14 },
});
