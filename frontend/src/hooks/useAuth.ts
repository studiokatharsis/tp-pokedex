import { useSyncExternalStore } from 'react';
import AuthenticationService from '../services/authenticationService';

export default function useAuth(): boolean {
  return useSyncExternalStore(
    (listener) => AuthenticationService.subscribe(listener),
    () => AuthenticationService.isAuthenticated(),
  );
}
