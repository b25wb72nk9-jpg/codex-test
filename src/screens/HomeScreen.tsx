import React from 'react';
import { View, StyleSheet, Text, ActivityIndicator, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import PrimaryButton from '@components/PrimaryButton';
import { useCars } from '@context/CarContext';
import { useLocation } from '@hooks/useLocation';
import { RootStackParamList } from '../types/navigation';

const HomeScreen: React.FC<NativeStackScreenProps<RootStackParamList, 'Home'>> = ({ navigation }) => {
  const { cars, selectedCarId } = useCars();
  const { coords, loading, error } = useLocation();

  const handleRequest = () => {
    if (!selectedCarId || !cars.length) {
      Alert.alert('Nincs autó', 'Először adj hozzá egy autót a profilodban.', [
        { text: 'Mégse', style: 'cancel' },
        { text: 'Ugrás a profilra', onPress: () => navigation.navigate('Profile') },
      ]);
      return;
    }
    navigation.navigate('RequestCreate');
  };

  return (
    <View style={styles.container}>
      {loading && (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#4CAF50" />
          <Text style={styles.loaderText}>Pozíció lekérése…</Text>
        </View>
      )}
      {!loading && coords && (
        <MapView
          style={styles.map}
          region={{
            latitude: coords.latitude,
            longitude: coords.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          showsUserLocation
        >
          <Marker coordinate={coords} title="Jelenlegi pozíció" />
        </MapView>
      )}
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <View style={styles.buttonContainer}>
        <PrimaryButton label="Autómentőt hívok" onPress={handleRequest} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDEDED',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderText: {
    marginTop: 12,
    color: '#333',
  },
  map: {
    flex: 1,
  },
  buttonContainer: {
    padding: 16,
    backgroundColor: '#fff',
  },
  error: {
    color: '#D32F2F',
    textAlign: 'center',
    marginVertical: 8,
  },
});

export default HomeScreen;
