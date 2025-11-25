
export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  RoleSelection: undefined;
  AuthSelection: undefined;
  PhoneBinding: undefined;
  Login: { role: 'customer' | 'operator' };
  CustomerTabs: { screen?: string; params?: any } | undefined;
  OperatorTabs: { screen?: string; params?: any } | undefined;
  
  // Commerce
  Search: undefined;
  EventDetails: { eventId: string };
  Checkout: { eventId: string; ticketCount: number };
  OrderConfirmation: { orderId: string };
  
  // Ticket Management
  TicketDetails: { ticketId: string };
  QRCode: { ticketId: string };
  
  // Reservation Flow
  SelectDate: { ticketId: string };
  SelectTime: { ticketId: string; date: string };
  ReservationContactInfo: { ticketId: string; date: string; timeSlotId: string };
  ConfirmReservation: { ticketId: string; date: string; timeSlotId: string; contactInfo: { email: string; phone: string } };
  ReservationSuccess: { reservationId: string };
  
  // Customer Account
  Profile: undefined;
  EditProfile: undefined;
  Settings: undefined;
  ActivityHistory: undefined;
  OrderHistory: undefined;
  OrderDetails: { orderId: string };
  HelpSupport: undefined;
  ReportIssue: undefined;
  
  // Operator
  Scanner: undefined;
  ManualEntry: undefined;
  ValidationResult: { status: 'valid' | 'invalid' | 'warning'; message: string; ticketData?: any };
  OperatorSettings: undefined;
};

export type TicketStatus = 'INACTIVE' | 'ACTIVE' | 'RESERVED' | 'VERIFIED' | 'EXPIRED';

export interface Ticket {
  id: string;
  code: string;
  eventId: string;
  eventName: string;
  eventImage: string;
  status: TicketStatus;
  holderName: string;
  type: string;
  reservation?: {
    date: string;
    timeSlot: string;
    status: 'CONFIRMED' | 'PENDING';
  };
}

export interface Event {
  id: string;
  title: string;
  date: string;
  price: number;
  image: string;
  location: string;
  description: string;
}

export interface TimeSlot {
  id: string;
  time: string; 
  capacity: number;
  booked: number;
  status: 'AVAILABLE' | 'LIMITED' | 'FULL';
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'Paid' | 'Pending' | 'Cancelled' | 'Refunded';
  eventName: string;
  items: { name: string; quantity: number; price: number }[];
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  icon: string;
  type: 'order' | 'security' | 'reservation';
}