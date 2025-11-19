import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import PaymentSelector, { PaymentMethod } from '@components/PaymentSelector';
import PrimaryButton from '@components/PrimaryButton';
import { useUser } from '@context/UserContext';
import { useCars } from '@context/CarContext';
import { useLocation } from '@hooks/useLocation';
import { createRequest } from '@services/assistanceService';
import { RootStackParamList } from '../types/navigation';

const RequestCreateScreen: React.FC<NativeStackScreenProps<RootStackParamList, 'RequestCreate'>> = ({
  navigation,
}) => {
  const { user } = useUser();
  const { cars, selectedCarId } = useCars();
  const { coords, loading, error } = useLocation();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash');
  const [submitting, setSubmitting] = useState(false);

  const selectedCar = useMemo(() => cars.find((car) => car.id === selectedCarId), [cars, selectedCarId]);

  const handleSubmit = async () => {
    if (!user || !selectedCar || !coords) {
      Alert.alert('Hiányzó adatok', 'Kérjük ellenőrizd, hogy regisztráltál-e és van-e pozíció.');
      return;
    }
    setSubmitting(true);
    try {
      const response = await createRequest(coords, user, selectedCar, paymentMethod);
      navigation.replace('RequestStatus', { requestId: response.requestId, paymentMethod });
    } catch (err) {
      Alert.alert('Hiba', 'Nem sikerült elküldeni a kérést.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Ügyfél</Text>
        <Text style={styles.value}>{user?.fullName}</Text>
        <Text style={styles.value}>{user?.phone}</Text>
        <Text style={styles.sectionTitle}>Autó</Text>
        {selectedCar ? (
          <Text style={styles.value}>{`${selectedCar.plate} · ${selectedCar.type} · ${selectedCar.year}`}</Text>
        ) : (
          <Text style={styles.warning}>Nincs kiválasztott autó.</Text>
        )}
        <Text style={styles.sectionTitle}>Hely</Text>
        {coords ? (
          <Text style={styles.value}>{`Lat: ${coords.latitude.toFixed(4)} · Lng: ${coords.longitude.toFixed(4)}`}</Text>
        ) : (
          <Text style={styles.warning}>{loading ? 'Pozíció betöltése…' : error || 'Nincs elérhető pozíció.'}</Text>
        )}
        <PaymentSelector selected={paymentMethod} onSelect={setPaymentMethod} />
      </View>
      <PrimaryButton label={submitting ? 'Küldés…' : 'Kérés elküldése'} onPress={handleSubmit} disabled={submitting} />
    </View>
  );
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
  sectionTitle: {
    fontWeight: '700',
    color: '#444',
    marginTop: 12,
  },
  value: {
    color: '#333',
    marginTop: 4,
  },
  warning: {
    color: '#D32F2F',
    marginTop: 4,
  },
});

export default RequestCreateScreen;
