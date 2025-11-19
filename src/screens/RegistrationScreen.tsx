import React, { useState } from 'react';
import { StyleSheet, Alert, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import InputField from '@components/InputField';
import PrimaryButton from '@components/PrimaryButton';
import { useUser } from '@context/UserContext';
import { RootStackParamList } from '../types/navigation';

const emailRegex = /[^@\s]+@[^@\s]+\.[^@\s]+/;

type Props = NativeStackScreenProps<RootStackParamList, 'Registration'>;

const RegistrationScreen: React.FC<Props> = ({ navigation }) => {
  const { saveUser } = useUser();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    if (!fullName || !email || !phone) {
      Alert.alert('Hoppá!', 'Minden mező kitöltése kötelező.');
      return false;
    }
    if (!emailRegex.test(email)) {
      Alert.alert('Email hiba', 'Kérjük, érvényes e-mail címet adj meg.');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSubmitting(true);
    try {
      await saveUser({ fullName, email, phone });
      navigation.replace('Home');
    } catch (error) {
      Alert.alert('Mentési hiba', 'Nem sikerült elmenteni az adatokat.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <InputField label="Teljes név" value={fullName} onChangeText={setFullName} placeholder="Kiss Pál" />
      <InputField label="E-mail cím" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" placeholder="pelda@email.hu" />
      <InputField label="Telefonszám" value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="+36 30 123 4567" />
      <PrimaryButton label={submitting ? 'Mentés…' : 'Regisztráció'} onPress={handleSubmit} disabled={submitting} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F2F2F2',
    padding: 20,
  },
});

export default RegistrationScreen;
