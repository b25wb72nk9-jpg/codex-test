import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import InputField from '@components/InputField';
import PrimaryButton from '@components/PrimaryButton';
import { useCars } from '@context/CarContext';
import { RootStackParamList } from '../types/navigation';

const AddCarScreen: React.FC<NativeStackScreenProps<RootStackParamList, 'AddCar'>> = ({ navigation }) => {
  const { addCar } = useCars();
  const [plate, setPlate] = useState('');
  const [type, setType] = useState('');
  const [year, setYear] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!plate || !type || !year) {
      Alert.alert('Hiba', 'Minden mezőt kötelező kitölteni.');
      return;
    }
    setSaving(true);
    try {
      await addCar({ plate, type, year });
      navigation.goBack();
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <InputField label="Rendszám" value={plate} onChangeText={setPlate} placeholder="ABC-123" autoCapitalize="characters" />
      <InputField label="Típus" value={type} onChangeText={setType} placeholder="Audi A4" />
      <InputField label="Évjárat" value={year} onChangeText={setYear} placeholder="2015" keyboardType="numeric" />
      <PrimaryButton label={saving ? 'Mentés…' : 'Mentés'} onPress={handleSave} disabled={saving} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    padding: 20,
  },
});

export default AddCarScreen;
