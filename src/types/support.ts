
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TicketStatus = 'open' | 'in-progress' | 'closed';
export type TicketCategory = 'account' | 'billing' | 'technical' | 'feature' | 'other';

export interface TicketMessage {
  sender: 'user' | 'support';
  text: string;
  time: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string;
  lastUpdated: string;
  category: TicketCategory;
  description: string;
  messages: TicketMessage[];
}
