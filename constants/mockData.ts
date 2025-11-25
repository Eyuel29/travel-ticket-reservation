
import { Event, Ticket, TimeSlot, Order, Activity } from '../types';

export const EVENTS: Event[] = [
  {
    id: '1',
    title: 'Indie Fest 2024',
    date: 'Fri, Aug 16, 7:00 PM',
    price: 49,
    location: 'Cosmic Amphitheater',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0td0X9VPQMUewRD5PPXSxLtwtjlWb-7dljAxHcJdF4Izi6iEA95VXqZk9B4EjkYPGxo9A-uejWtgWYYmF8bgDKudEj-BZ2bMHftbzN3c4EjP1qYrcZy9YjFKsTu59EBAM5CXYGSghhsSZbpWuuBSd7gfGnL2n4TtLf4s2JfvYXhXwjzcG3tvLiEZx-L2QAULx6lDZfbCiQF9K2nuvLPLhMEblfwjZ2__VEbsqzfLnoBtJp1PInViNtHAE-YzIG2mgFKb6zyjMvys',
    description: 'Experience the best indie bands from around the globe in an open-air setting.'
  },
  {
    id: '2',
    title: 'City Lights Evening Tour',
    date: 'Daily, 8:00 PM',
    price: 49.99,
    location: 'City Center',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABkaq6K7skvuria7nloHL1GtSUaxbDXGdAQW6jl9XTxrnW5eWaay1bDRfzejBAhROekWezCE4w1Cq2aOoiQ_oDWsXrxh5M6EcThwSIRVOV8MrgBBIhUsVawQ_wNUKoGVKtwonqvwMKazt9g8N2EU-NDnynnYftq8pJeA9E9NyEaQEKLLFToiOAozFgPCqmcsL1aYppiLSdyACA8EuGOzsbA70xrWze3wApQEwfbiAo_H3PfAjqn35EwMCVhPyQnxlmeYcxi0Gmf_g',
    description: 'A guided tour of the city\'s most iconic illuminated landmarks.'
  },
  {
    id: '3',
    title: 'Knights vs Dragons - Finals',
    date: 'Sat, Aug 17, 8:00 PM',
    price: 89,
    location: 'Grand Arena',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_bjw157f1A1ByM2ZEpgsoM0Xngt17pRqnDi77Wx-N3Nbtu_-ipj-Spwr2r37FF4zgQWH1Pru7riZoXgyI0G_wK4fH-nvL2xEbLBB3CFPSvzUSXk94_agrblrkc0UxaPzYN4dbOZuhhB6LYA2eX41eKyeO4llfk1mcGnqvAFD7b10k7BFMg_l_HwDOWJTUX21E1MmtGWnRyyJ93svitYFWvhqqykw1Zw9UQZLApJG7WuRFhn_FAb2m9Ru8gO_0OShpAL7X_Td86IE',
    description: 'The championship game of the season.'
  }
];

export const TICKETS: Ticket[] = [
  {
    id: 't1',
    code: 'A1B2-C3D4-E5F6',
    eventId: '1',
    eventName: 'Indie Fest 2024',
    eventImage: EVENTS[0].image,
    status: 'ACTIVE',
    holderName: 'Alex Doe',
    type: 'General Admission'
  },
  {
    id: 't2',
    code: 'XA7-23B-9C1',
    eventId: '2',
    eventName: 'City Lights Evening Tour',
    eventImage: EVENTS[1].image,
    status: 'RESERVED',
    holderName: 'Alex Doe',
    type: 'Adult Ticket',
    reservation: {
      date: '2024-10-26',
      timeSlot: '10:30 AM - 11:00 AM',
      status: 'CONFIRMED'
    }
  },
  {
    id: 't3',
    code: 'OLD-123-XYZ',
    eventId: '3',
    eventName: 'National History Museum',
    eventImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhcugd7V2Xl0Knvkt16UASwXNRbYVCnJJmgMCc8UBNKodfYEt3-aqAPMYcHP7f2KMtvG1qP7hyY0Jp57ryfUvGx_4ct3RGLDjNU2uOR-qJ3AchlqfhJSI81IgIzghxOmGIWNGQ9xLQSBUhNpqAeLwiWCgGA6VWVKgaXVxY3OJf00ezfm4P9nFAD9QAFcdjhTT3mZhz1BG07aFkn8-0ffBuOZmUlEGa4SF-DJtGbHBV7qi1gvhM_1V3O8MkNqjY-GDcIDehhopbdBA',
    status: 'VERIFIED', // Used
    holderName: 'Alex Doe',
    type: 'Adult Ticket'
  }
];

export const TIME_SLOTS: TimeSlot[] = [
  { id: 'ts1', time: '10:00 AM - 11:00 AM', capacity: 200, booked: 150, status: 'AVAILABLE' },
  { id: 'ts2', time: '11:00 AM - 12:00 PM', capacity: 200, booked: 165, status: 'LIMITED' },
  { id: 'ts3', time: '12:00 PM - 01:00 PM', capacity: 200, booked: 200, status: 'FULL' },
  { id: 'ts4', time: '01:00 PM - 02:00 PM', capacity: 200, booked: 2, status: 'AVAILABLE' },
];

export const ORDERS: Order[] = [
  { id: '12345678', date: 'Jan 15, 2024', total: 75.00, status: 'Paid', eventName: 'Cosmic Gate Concert', items: [{ name: 'General Admission', quantity: 1, price: 75.00 }] },
  { id: '12345677', date: 'Dec 20, 2023', total: 250.00, status: 'Pending', eventName: 'Tech Conf 2024', items: [{ name: 'VIP Pass', quantity: 1, price: 250.00 }] },
  { id: '12345676', date: 'Nov 05, 2023', total: 30.00, status: 'Cancelled', eventName: 'Movie Premiere', items: [{ name: 'Seat B4', quantity: 1, price: 30.00 }] },
];

export const ACTIVITIES: Activity[] = [
  { id: '1', title: 'Order Confirmed', description: 'The Grand Symphony - 2 Tickets', timestamp: 'Today, 10:45 AM', icon: 'confirmation-number', type: 'order' },
  { id: '2', title: 'Password Updated', description: 'Security update', timestamp: 'Yesterday, 8:12 PM', icon: 'lock', type: 'security' },
  { id: '3', title: 'Successful Login', description: 'From iPhone 15 Pro', timestamp: 'Jul 18, 2024', icon: 'shield', type: 'security' },
  { id: '4', title: 'Reservation Made', description: 'Parking at Arena Lot B', timestamp: 'Jul 15, 2024', icon: 'event', type: 'reservation' },
];
