import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { books } from '@/constants/libraryData';
import { SessionUser } from '@/contexts/SessionContext';

export type LoanStatus = 'pending' | 'approved' | 'scheduled' | 'active' | 'returned' | 'late' | 'rejected';

export type Loan = {
  id: string;
  userEmail: string;
  userName: string;
  bookId: number;
  bookTitle: string;
  createdAt: string;
  approvedAt?: string;
  startAt?: string;
  dueAt?: string;
  returnedAt?: string;
  status: LoanStatus;
  fine?: number;
  note?: string;
};

type LoanContextType = {
  loans: Loan[];
  requestLoan: (user: SessionUser, bookId: number) => void;
  approveLoan: (id: string) => void;
  rejectLoan: (id: string) => void;
  setSchedule: (id: string, startAt: string, dueAt: string) => void;
  markReturned: (id: string) => void;
  applyFine: (id: string, amount: number, note?: string) => void;
  refreshLateStatus: () => void;
};

const LoanContext = createContext<LoanContextType | undefined>(undefined);

function loadLocal(): Loan[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem('loans');
    if (!raw) return [];
    return JSON.parse(raw) as Loan[];
  } catch {
    return [];
  }
}

function saveLocal(loans: Loan[]) {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem('loans', JSON.stringify(loans));
  } catch {
    // ignore
  }
}

function autoLate(loans: Loan[]): Loan[] {
  const now = Date.now();
  return loans.map((l) => {
    if (l.dueAt && !l.returnedAt && (l.status === 'active' || l.status === 'scheduled')) {
      const due = new Date(l.dueAt).getTime();
      if (now > due) {
        return { ...l, status: 'late', note: l.note ?? 'Terlambat mengembalikan buku' };
      }
    }
    return l;
  });
}

export function LoanProvider({ children }: { children: React.ReactNode }) {
  const [loans, setLoans] = useState<Loan[]>(() => autoLate(loadLocal()));

  useEffect(() => {
    saveLocal(loans);
  }, [loans]);

  const refreshLateStatus = () => setLoans((prev) => autoLate(prev));

  const value = useMemo(
    () => ({
      loans,
      requestLoan: (user: SessionUser, bookId: number) => {
        const book = books.find((b) => b.id === bookId);
        if (!book) return;
        const newLoan: Loan = {
          id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
          userEmail: user.email,
          userName: user.name,
          bookId,
          bookTitle: book.title,
          createdAt: new Date().toISOString(),
          status: 'pending',
        };
        setLoans((prev) => [newLoan, ...prev]);
      },
      approveLoan: (id: string) =>
        setLoans((prev) =>
          prev.map((l) => (l.id === id ? { ...l, status: 'approved', approvedAt: new Date().toISOString(), note: undefined } : l)),
        ),
      rejectLoan: (id: string) =>
        setLoans((prev) => prev.map((l) => (l.id === id ? { ...l, status: 'rejected', note: 'Ditolak guru' } : l))),
      setSchedule: (id: string, startAt: string, dueAt: string) =>
        setLoans((prev) =>
          prev.map((l) =>
            l.id === id ? { ...l, startAt, dueAt, status: 'scheduled', note: undefined } : l,
          ),
        ),
      markReturned: (id: string) =>
        setLoans((prev) =>
          prev.map((l) => {
            if (l.id !== id) return l;
            const now = new Date().toISOString();
            if (l.dueAt && new Date(now) > new Date(l.dueAt)) {
              return { ...l, returnedAt: now, status: 'late', note: 'Terlambat, cek denda' };
            }
            return { ...l, returnedAt: now, status: 'returned', note: 'Dikembalikan tepat waktu' };
          }),
        ),
      applyFine: (id: string, amount: number, note?: string) =>
        setLoans((prev) =>
          prev.map((l) => (l.id === id ? { ...l, fine: amount, note: note ?? 'Denda keterlambatan' } : l)),
        ),
      refreshLateStatus,
    }),
    [loans],
  );

  return <LoanContext.Provider value={value}>{children}</LoanContext.Provider>;
}

export function useLoans() {
  const ctx = useContext(LoanContext);
  if (!ctx) throw new Error('useLoans must be used within LoanProvider');
  return ctx;
}











