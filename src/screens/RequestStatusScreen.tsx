import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import StatusBadge from '@components/StatusBadge';
import { PaymentMethod } from '@components/PaymentSelector';
import PrimaryButton from '@components/PrimaryButton';
import { useCars } from '@context/CarContext';
import { getRequestStatus, cancelRequest, RequestStatus } from '@services/assistanceService';
import { RootStackParamList } from '../types/navigation';

const RequestStatusScreen: React.FC<NativeStackScreenProps<RootStackParamList, 'RequestStatus'>> = ({
  route,
  navigation,
}) => {
  const { requestId, paymentMethod } = route.params;
  const { cars, selectedCarId } = useCars();
  const [status, setStatus] = useState<RequestStatus>('searching');

  useEffect(() => {
    let isMounted = true;
    let timeout: NodeJS.Timeout;

    const poll = async () => {
      const nextStatus = await getRequestStatus(requestId);
      if (!isMounted) return;
      setStatus(nextStatus);
      if (nextStatus !== 'completed') {
        timeout = setTimeout(poll, 3500);
      }
    };

    timeout = setTimeout(poll, 3500);
    return () => {
      isMounted = false;
      if (timeout) clearTimeout(timeout);
    };
  }, [requestId]);

  const handleCancel = async () => {
    await cancelRequest(requestId);
    navigation.navigate('Home');
  };

  const selectedCar = cars.find((car) => car.id === selectedCarId);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Kérés ID: {requestId}</Text>
        <StatusBadge status={status} />
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fizetési mód</Text>
          <Text style={styles.value}>{paymentLabel(paymentMethod)}</Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Autó</Text>
          {selectedCar ? (
            <Text style={styles.value}>{`${selectedCar.plate} · ${selectedCar.type} (${selectedCar.year})`}</Text>
          ) : (
            <Text style={styles.warning}>Nincs autó kiválasztva.</Text>
          )}
        </View>
      </View>
      <PrimaryButton label="Kérés törlése" onPress={handleCancel} />
    </View>
  );
};

const paymentLabel = (method: PaymentMethod) => {
  switch (method) {
    case 'card':
      return 'Bankkártya';
    case 'transfer':
      return 'Utalás';
    default:
      return 'Készpénz';
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    padding: 20,
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  title: {
    fontWeight: '700',
    fontSize: 18,
    color: '#333',
    marginBottom: 12,
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    color: '#555',
    fontWeight: '600',
    marginBottom: 6,
  },
  value: {
    color: '#333',
  },
  warning: {
    color: '#D32F2F',
  },
});

export default RequestStatusScreen;
