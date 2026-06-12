export type TripStatus =
  | "lead"
  | "planning"
  | "quoted"
  | "awaiting_deposit"
  | "booked"
  | "final_payment_due"
  | "traveling_soon"
  | "completed"
  | "cancelled";

export type InquiryStatus =
  | "new"
  | "contacted"
  | "waiting_client"
  | "quote_prepared"
  | "booked"
  | "lost"
  | "follow_up_needed";

export type TravelStyle =
  | "luxury"
  | "budget"
  | "family"
  | "romantic"
  | "adventure"
  | "relaxation"
  | "all_inclusive"
  | "cruise"
  | "cultural"
  | "group"
  | "honeymoon"
  | "destination_wedding";

export type TripType =
  | "cruise"
  | "resort"
  | "all_inclusive"
  | "disney"
  | "europe"
  | "mexico_caribbean"
  | "family_vacation"
  | "honeymoon"
  | "group_trip"
  | "corporate"
  | "destination_wedding"
  | "weekend_getaway";

export type ContactMethod = "email" | "phone" | "text" | "any";

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  preferredContact: ContactMethod;
  birthday?: string;
  anniversary?: string;
  passportStatus: "valid" | "expired" | "none";
  travelStyle: TravelStyle[];
  favoriteDestinations: string[];
  budgetRange: string;
  tags: string[];
  notes: string;
  createdAt: string;
  lastContact: string;
  avatar?: string;
}

export interface Trip {
  id: string;
  title: string;
  clientId: string;
  clientName: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  travelers: number;
  status: TripStatus;
  budget: number;
  bookingAmount: number;
  commissionRate: number;
  vendor: string;
  confirmationNumber?: string;
  paymentDeadline?: string;
  finalPaymentDate?: string;
  notes: string;
  upsells: UpsellItem[];
  createdAt: string;
  tripType: TripType;
}

export interface UpsellItem {
  id: string;
  type: string;
  description: string;
  estimatedValue: number;
  status: "suggested" | "offered" | "accepted" | "declined";
}

export interface Inquiry {
  id: string;
  type: "general" | "cruise" | "group";
  clientName: string;
  email: string;
  phone: string;
  destination: string;
  travelDates: string;
  travelers: number;
  budget: string;
  travelStyle: TravelStyle;
  tripType: TripType;
  status: InquiryStatus;
  notes: string;
  aiSummary?: string;
  createdAt: string;
  groupName?: string;
  cruiseLine?: string;
}

export interface FollowUp {
  id: string;
  tripId: string;
  clientId: string;
  clientName: string;
  type: string;
  triggerTiming: string;
  scheduledDate: string;
  status: "pending" | "sent" | "skipped";
  message: string;
  requiresApproval: boolean;
}

export interface EmailTemplate {
  id: string;
  title: string;
  category: string;
  subject: string;
  body: string;
  variables: string[];
}

export interface Vendor {
  id: string;
  name: string;
  type: string;
  website: string;
  contact: string;
  commissionNotes: string;
  bestFor: string;
  notes: string;
}

export interface Destination {
  id: string;
  name: string;
  region: string;
  bestMonths: string[];
  goodFor: string[];
  avgBudget: string;
  visaNotes: string;
  activities: string[];
  notes: string;
}

export interface DashboardStats {
  newLeads: number;
  activeClients: number;
  tripsInPlanning: number;
  bookedTrips: number;
  followUpsDue: number;
  estimatedCommission: number;
  groupInquiries: number;
  monthlyRevenue: { month: string; revenue: number; leads: number }[];
}
