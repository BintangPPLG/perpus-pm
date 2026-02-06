import React, { createContext, useContext, useMemo, useState } from 'react';

import authData from '@/assets/data/data.json';

export type UserRole = 'admin' | 'guru' | 'petugas' | 'user';

export type SessionUser = {
  name: string;
  email: string;
  role: UserRole;
};

type SessionContextType = {
  user: SessionUser | null;
  loginDirect: (user: SessionUser) => void;
  loginWithAuth: (email: string, password: string) => boolean;
  registerUser: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  updateUser: (updates: Partial<SessionUser>) => void;
  kickUser: (email: string) => void;
  editUser: (email: string, newEmail: string, newPassword: string) => boolean;
  deleteUser: (email: string) => boolean;
  updateAccount: (updates: { name?: string; email?: string; password?: string }) => boolean;
  deleteAccount: () => boolean;
  allUsers: StoredUser[];
};

type StoredUser = SessionUser & { password: string };

const baseUsers: StoredUser[] = authData.users as StoredUser[];

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [extraUsers, setExtraUsers] = useState<StoredUser[]>([]);

  const findUser = (email: string, password: string) => {
    const merged = [...baseUsers, ...extraUsers];
    return merged.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    );
  };

  const value = useMemo(
    () => ({
      user,
      loginDirect: (nextUser: SessionUser) => setUser(nextUser),
      loginWithAuth: (email: string, password: string) => {
        const found = findUser(email, password);
        if (found) {
          setUser({ name: found.name, email: found.email, role: found.role });
          return true;
        }
        return false;
      },
      registerUser: (name: string, email: string, password: string) => {
        const exists =
          baseUsers.some((u) => u.email.toLowerCase() === email.toLowerCase()) ||
          extraUsers.some((u) => u.email.toLowerCase() === email.toLowerCase());
        if (exists) return false;
        const newUser: StoredUser = { name, email, password, role: 'user' };
        setExtraUsers((prev) => [...prev, newUser]);
        return true;
      },
      logout: () => setUser(null),
      updateUser: (updates: Partial<SessionUser>) =>
        setUser((prev) => (prev ? { ...prev, ...updates } : prev)),
      kickUser: (email: string) => {
        setExtraUsers((prev) => prev.filter((u) => u.email !== email));
      },
      editUser: (email: string, newEmail: string, newPassword: string) => {
        const userIndex = extraUsers.findIndex((u) => u.email === email);
        if (userIndex === -1) return false;
        const updatedUser = { ...extraUsers[userIndex], email: newEmail, password: newPassword };
        setExtraUsers((prev) => {
          const newUsers = [...prev];
          newUsers[userIndex] = updatedUser;
          return newUsers;
        });
        return true;
      },
      deleteUser: (email: string) => {
        const userExists = extraUsers.some((u) => u.email === email);
        if (!userExists) return false;
        setExtraUsers((prev) => prev.filter((u) => u.email !== email));
        return true;
      },
      updateAccount: (updates: { name?: string; email?: string; password?: string }) => {
        if (!user) return false;
        const currentEmail = user.email;
        const isBaseUser = baseUsers.some(
          (u) => u.email.toLowerCase() === currentEmail.toLowerCase(),
        );
        if (isBaseUser) {
          if (updates.name) {
            setUser((prev) => (prev ? { ...prev, name: updates.name! } : prev));
            return true;
          }
          return false;
        }
        const idx = extraUsers.findIndex(
          (u) => u.email.toLowerCase() === currentEmail.toLowerCase(),
        );
        if (idx === -1) return false;
        const desiredEmail = updates.email ?? extraUsers[idx].email;
        const emailTaken =
          baseUsers.some((u) => u.email.toLowerCase() === desiredEmail.toLowerCase()) ||
          extraUsers.some((u, i) => i !== idx && u.email.toLowerCase() === desiredEmail.toLowerCase());
        if (updates.email && emailTaken) return false;
        const nextUser: StoredUser = {
          ...extraUsers[idx],
          name: updates.name ?? extraUsers[idx].name,
          email: desiredEmail,
          password: updates.password ?? extraUsers[idx].password,
        };
        setExtraUsers((prev) => {
          const arr = [...prev];
          arr[idx] = nextUser;
          return arr;
        });
        setUser((prev) => (prev ? { ...prev, name: nextUser.name, email: nextUser.email } : prev));
        return true;
      },
      deleteAccount: () => {
        if (!user) return false;
        const currentEmail = user.email;
        const isBaseUser = baseUsers.some(
          (u) => u.email.toLowerCase() === currentEmail.toLowerCase(),
        );
        if (isBaseUser) return false;
        const exists = extraUsers.some(
          (u) => u.email.toLowerCase() === currentEmail.toLowerCase(),
        );
        if (!exists) return false;
        setExtraUsers((prev) => prev.filter((u) => u.email.toLowerCase() !== currentEmail.toLowerCase()));
        setUser(null);
        return true;
      },
      allUsers: [...baseUsers, ...extraUsers],
    }),
    [user, extraUsers],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) {
    throw new Error('useSession must be used inside SessionProvider');
  }
  return ctx;
}
