import { ApolloClient, InMemoryCache, createHttpLink, ApolloLink } from '@apollo/client';
import { CombinedGraphQLErrors } from '@apollo/client/errors';
import { ErrorLink } from '@apollo/client/link/error';
import { setContext } from '@apollo/client/link/context';
import * as SecureStore from 'expo-secure-store';
import { API_URL } from '../constants/api';

const fetchWithTimeout: typeof fetch = (input, init) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), 30000);
  return fetch(input, { ...init, signal: controller.signal }).finally(() => clearTimeout(id));
};

const httpLink = createHttpLink({
  uri: API_URL,
  fetch: fetchWithTimeout,
});

const authLink = setContext(async (_, { headers }) => {
  const token = await SecureStore.getItemAsync('accessToken');
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '',
      'Content-Type': 'application/json',
      // Identifies the first-party mobile app so the backend can skip the
      // web-only reCAPTCHA on login/register.
      'x-app-client': 'carmarket365-mobile',
    },
  };
});

/** Forget the signed-in session on this phone. */
export async function clearSession(): Promise<void> {
  await Promise.all(
    ['accessToken', 'refreshToken', 'userId'].map((key) => SecureStore.deleteItemAsync(key)),
  );
}

export function isAuthError(error: unknown): boolean {
  return CombinedGraphQLErrors.is(error) && error.errors.some((e) => e.extensions?.code === 'UNAUTHENTICATED');
}

let onAuthError: (() => void) | null = null;
export function setAuthErrorHandler(handler: () => void) {
  onAuthError = handler;
}

// Sign out when the server no longer accepts our session. A wrong password at
// sign-in gives the same error, but then there is no session to end.
const errorLink = new ErrorLink(({ error }) => {
  if (!isAuthError(error)) return;
  SecureStore.getItemAsync('accessToken')
    .then(async (token) => {
      if (!token) return;
      await clearSession();
      onAuthError?.();
    })
    .catch(() => {});
});

export const apolloClient = new ApolloClient({
  link: ApolloLink.from([errorLink, authLink, httpLink]),
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          cars: {
            keyArgs: ['make', 'model', 'fuelType', 'transmission', 'vehicleType', 'condition', 'location'],
            merge(existing, incoming) {
              return incoming;
            },
          },
        },
      },
    },
  }),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'cache-and-network',
    },
  },
});
