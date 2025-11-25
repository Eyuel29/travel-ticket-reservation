import React, { createContext, useContext, useState } from 'react';
import { TICKETS } from '@/constants/mockData';
import { Ticket } from '@/types';

interface TicketContextType {
  tickets: Ticket[];
  validateTicket: (code: string) => { status: 'valid' | 'invalid' | 'warning'; ticket?: Ticket; message: string };
  redeemTicket: (ticketId: string) => void;
}

const TicketContext = createContext<TicketContextType>({
  tickets: [],
  validateTicket: () => ({ status: 'invalid', message: 'Error' }),
  redeemTicket: () => {},
});

export const useTicketData = () => useContext(TicketContext);

export const TicketProvider = ({ children }: { children: React.ReactNode }) => {
  const [tickets, setTickets] = useState<Ticket[]>(TICKETS);

  const validateTicket = (code: string): { status: 'valid' | 'invalid' | 'warning'; ticket?: Ticket; message: string } => {
    const normalizedCode = code.toUpperCase().trim();
    const ticket = tickets.find(t => t.code === normalizedCode);

    if (!ticket) {
      return { status: 'invalid', message: 'Ticket code not found.' };
    }

    if (ticket.status === 'VERIFIED') {
      return { status: 'warning', ticket, message: 'Already Verified' };
    }

    if (ticket.status === 'EXPIRED') {
      return { status: 'invalid', ticket, message: 'Ticket Expired' };
    }

    if (ticket.status === 'RESERVED' || ticket.status === 'ACTIVE') {
      // In a real app, check date here
      return { status: 'valid', ticket, message: 'Entry Allowed' };
    }

    return { status: 'invalid', message: 'Invalid Ticket Status' };
  };

  const redeemTicket = (ticketId: string) => {
    setTickets(prev => prev.map(t => t.id === ticketId ? { ...t, status: 'VERIFIED' } : t));
  };

  return (
    <TicketContext.Provider value={{ tickets, validateTicket, redeemTicket }}>
      {children}
    </TicketContext.Provider>
  );
};