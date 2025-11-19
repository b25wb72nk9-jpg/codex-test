import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface StatusBadgeProps {
  status: 'searching' | 'on_the_way' | 'completed';
}

const statusCopy: Record<StatusBadgeProps['status'], string> = {
  searching: 'Keresés…',
  on_the_way: 'Autómentő úton van',
  completed: 'Teljesítve',
};

const statusColor: Record<StatusBadgeProps['status'], string> = {
  searching: '#FBC02D',
  on_the_way: '#4CAF50',
  completed: '#2E7D32',
};

/**
 * Pill shaped indicator for the current request status.
 */
const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  return (
    <View style={[styles.container, { backgroundColor: `${statusColor[status]}22`, borderColor: statusColor[status] }] }>
      <Text style={[styles.label, { color: statusColor[status] }]}>{statusCopy[status]}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  label: {
    fontWeight: '600',
  },
});

export default StatusBadge;
