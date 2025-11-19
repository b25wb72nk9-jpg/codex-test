import { PaymentMethod } from '@components/PaymentSelector';

export type RootStackParamList = {
  Registration: undefined;
  Home: undefined;
  RequestCreate: undefined;
  RequestStatus: {
    requestId: string;
    paymentMethod: PaymentMethod;
  };
  Profile: undefined;
  AddCar: undefined;
};
