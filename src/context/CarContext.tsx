import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Car {
  id: string;
  plate: string;
  type: string;
  year: string;
}

interface CarContextState {
  cars: Car[];
  addCar: (car: Omit<Car, 'id'>) => Promise<void>;
  selectCar: (carId: string) => Promise<void>;
  selectedCarId: string | null;
}

const STORAGE_KEY = 'AUTOMENTO_CARS';
const SELECTED_KEY = 'AUTOMENTO_SELECTED_CAR';

const CarContext = createContext<CarContextState | undefined>(undefined);

export const CarProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cars, setCars] = useState<Car[]>([]);
  const [selectedCarId, setSelectedCarId] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [storedCars, storedSelected] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEY),
          AsyncStorage.getItem(SELECTED_KEY),
        ]);
        if (storedCars) {
          setCars(JSON.parse(storedCars));
        }
        if (storedSelected) {
          setSelectedCarId(storedSelected);
        }
      } catch (error) {
        console.warn('Failed to load car data', error);
      }
    })();
  }, []);

  const persistCars = async (nextCars: Car[]) => {
    setCars(nextCars);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextCars));
  };

  const addCar = async (car: Omit<Car, 'id'>) => {
    const newCar: Car = { ...car, id: `${Date.now()}` };
    const nextCars = [...cars, newCar];
    await persistCars(nextCars);
    if (!selectedCarId) {
      await selectCar(newCar.id);
    }
  };

  const selectCar = async (carId: string) => {
    setSelectedCarId(carId);
    await AsyncStorage.setItem(SELECTED_KEY, carId);
  };

  return (
    <CarContext.Provider value={{ cars, addCar, selectCar, selectedCarId }}>
      {children}
    </CarContext.Provider>
  );
};

export const useCars = (): CarContextState => {
  const ctx = useContext(CarContext);
  if (!ctx) {
    throw new Error('useCars must be used within CarProvider');
  }
  return ctx;
};
