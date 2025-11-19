import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export type PaymentMethod = 'cash' | 'card' | 'transfer';

interface PaymentSelectorProps {
  selected: PaymentMethod;
  onSelect: (method: PaymentMethod) => void;
}

const options: { label: string; value: PaymentMethod }[] = [
  { label: 'Készpénz', value: 'cash' },
  { label: 'Bankkártya', value: 'card' },
  { label: 'Utalás', value: 'transfer' },
];

/**
 * Toggle component for choosing between payment methods.
 */
const PaymentSelector: React.FC<PaymentSelectorProps> = ({ selected, onSelect }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Fizetési mód</Text>
      <View style={styles.options}>
        {options.map((option) => {
          const isActive = selected === option.value;
          return (
            <TouchableOpacity
              key={option.value}
              style={[styles.option, isActive && styles.activeOption]}
              onPress={() => onSelect(option.value)}
            >
              <Text style={[styles.optionLabel, isActive && styles.activeLabel]}>{option.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  label: {
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  options: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  option: {
    flex: 1,
    paddingVertical: 12,
    marginHorizontal: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DDD',
    backgroundColor: '#fff',
  },
  optionLabel: {
    textAlign: 'center',
    fontWeight: '500',
    color: '#555',
  },
  activeOption: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
  },
  activeLabel: {
    color: '#2E7D32',
  },
});

export default PaymentSelector;
