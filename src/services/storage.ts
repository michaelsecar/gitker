import Conf from 'conf';

interface StoreSchema {
  token: string;
  user: {
    id: number;
    login: string;
  } | null;
}

const store = new Conf<StoreSchema>({
  projectName: 'gitker',
  defaults: {
    token: '',
    user: null
  }
});

export function saveToken(token: string): void {
  store.set('token', token);
}

export function getToken(): string {
  return store.get('token');
}

export function saveUser(user: StoreSchema['user']): void {
  store.set('user', user);
}

export function getUser(): StoreSchema['user'] {
  return store.get('user');
}

export function clearAuth(): void {
  store.delete('token');
  store.delete('user');
}

export function isAuthenticated(): boolean {
  return !!getToken();
}
