import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from '@screens/HomeScreen';
import RegistrationScreen from '@screens/RegistrationScreen';
import RequestCreateScreen from '@screens/RequestCreateScreen';
import RequestStatusScreen from '@screens/RequestStatusScreen';
import ProfileScreen from '@screens/ProfileScreen';
import AddCarScreen from '@screens/AddCarScreen';
import { UserProvider, useUser } from '@context/UserContext';
import { CarProvider } from '@context/CarContext';
import { RootStackParamList } from './src/types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  const { user, loading } = useUser();

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#4CAF50" />
        <Text style={styles.loaderText}>Betöltés…</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#fff' },
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: '#F2F2F2' },
        }}
      >
        {!user ? (
          <Stack.Screen name="Registration" component={RegistrationScreen} options={{ title: 'Regisztráció' }} />
        ) : (
          <>
            <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Autómentő' }} />
            <Stack.Screen name="RequestCreate" component={RequestCreateScreen} options={{ title: 'Kérés összefoglaló' }} />
            <Stack.Screen name="RequestStatus" component={RequestStatusScreen} options={{ title: 'Kérés státusza' }} />
            <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profil' }} />
            <Stack.Screen name="AddCar" component={AddCarScreen} options={{ title: 'Autó hozzáadása' }} />
          </>
        )}
      </Stack.Navigator>
      <StatusBar style="dark" />
    </NavigationContainer>
  );
};

const App = () => {
  return (
    <SafeAreaProvider>
      <UserProvider>
        <CarProvider>
          <AppNavigator />
        </CarProvider>
      </UserProvider>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F2F2F2',
  },
  loaderText: {
    marginTop: 12,
    color: '#333',
  },
});

export default App;
