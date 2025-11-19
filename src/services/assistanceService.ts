import { Coordinates } from '@hooks/useLocation';
import { UserProfile } from '@context/UserContext';
import { Car } from '@context/CarContext';

const mockStatusFlow = ['searching', 'on_the_way', 'completed'] as const;
export type RequestStatus = (typeof mockStatusFlow)[number];

export interface AssistanceRequestResponse {
  requestId: string;
  status: RequestStatus;
}

/**
 * Simulates sending a rescue request to a backend.
 */
export const createRequest = async (
  location: Coordinates,
  user: UserProfile,
  car: Car,
  paymentMethod: string,
): Promise<AssistanceRequestResponse> => {
  console.log('Mock createRequest', { location, user, car, paymentMethod });
  await wait(1500);
  return { requestId: `${Date.now()}`, status: 'searching' };
};

export const getRequestStatus = async (requestId: string): Promise<RequestStatus> => {
  console.log('Mock getRequestStatus', requestId);
  await wait(2000);
  const index = Math.floor(Math.random() * mockStatusFlow.length);
  return mockStatusFlow[index];
};

export const cancelRequest = async (requestId: string): Promise<boolean> => {
  console.log('Mock cancelRequest', requestId);
  await wait(800);
  return true;
};

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
