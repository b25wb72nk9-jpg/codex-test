import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import PrimaryButton from '@components/PrimaryButton';
import { useUser } from '@context/UserContext';
import { useCars } from '@context/CarContext';
import { RootStackParamList } from '../types/navigation';

const ProfileScreen: React.FC<NativeStackScreenProps<RootStackParamList, 'Profile'>> = ({ navigation }) => {
  const { user } = useUser();
  const { cars, selectedCarId, selectCar } = useCars();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Felhasználó</Text>
        <Text style={styles.value}>{user?.fullName}</Text>
        <Text style={styles.value}>{user?.email}</Text>
        <Text style={styles.value}>{user?.phone}</Text>
      </View>
      <View style={[styles.card, styles.listCard]}>
        <Text style={styles.sectionTitle}>Autók</Text>
        <FlatList
          data={cars}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={<Text style={styles.warning}>Nincs még autó hozzáadva.</Text>}
          renderItem={({ item }) => {
            const isSelected = item.id === selectedCarId;
            return (
              <TouchableOpacity style={[styles.carItem, isSelected && styles.carItemSelected]} onPress={() => selectCar(item.id)}>
                <Text style={styles.carText}>{`${item.plate} · ${item.type} (${item.year})`}</Text>
                {isSelected ? <Text style={styles.badge}>Aktív</Text> : null}
              </TouchableOpacity>
            );
          }}
        />
      </View>
      <PrimaryButton label="Autó hozzáadása" onPress={() => navigation.navigate('AddCar')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  listCard: {
    flex: 1,
  },
  sectionTitle: {
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  value: {
    color: '#555',
    marginTop: 4,
  },
  warning: {
    color: '#D32F2F',
  },
  carItem: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  carItemSelected: {
    borderColor: '#4CAF50',
    backgroundColor: '#E8F5E9',
  },
  carText: {
    color: '#333',
  },
  badge: {
    color: '#2E7D32',
    fontWeight: '700',
  },
});

export default ProfileScreen;
