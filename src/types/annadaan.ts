export type UserRole = "donor" | "receiver" | "volunteer" | "admin";

export type VerificationStatus = "pending" | "verified" | "rejected";

export type DonationStatus =
  | "posted"
  | "claimed"
  | "volunteer_assigned"
  | "picked_up"
  | "delivered"
  | "completed"
  | "expired"
  | "cancelled";

export type EventType = "wedding" | "party" | "corporate" | "restaurant" | "other";

export type FoodUnit = "plates" | "kg" | "packets";

export type DietType = "veg" | "non_veg";

export type Locale = "en" | "te" | "hi";

export interface Profile {
  id: string;
  phone: string;
  name: string;
  organizationName: string;
  role: UserRole;
  verificationStatus: VerificationStatus;
  rejectionReason?: string;
  fssaiOrRegNumber?: string;
  address: string;
  area: string;
  lat: number;
  lng: number;
  language: Locale;
  notificationRadiusKm: number;
  isAvailable: boolean; // Volunteer availability toggle
  createdAt: string;
}

export interface DonationItem {
  id: string;
  name: string;
  diet: DietType;
  quantity: number;
  unit: FoodUnit;
}

export interface Donation {
  id: string;
  donorId: string;
  donorName: string;
  donorOrgName: string;
  donorPhone: string;
  eventType: EventType;
  eventName: string;
  address: string;
  area: string;
  lat: number;
  lng: number;
  contactPerson: string;
  items: DonationItem[];
  approxMeals: number;
  approxKg: number;
  cookedAt: string;
  safeUntil: string;
  packagingAvailable: boolean;
  freshnessConfirmed: boolean;
  status: DonationStatus;
  claimedById?: string;
  claimedByName?: string;
  claimedByPhone?: string;
  claimedByAddress?: string;
  claimedByLat?: number;
  claimedByLng?: number;
  peopleToServe?: number;
  volunteerId?: string;
  volunteerName?: string;
  volunteerPhone?: string;
  pickedUpAt?: string;
  deliveredAt?: string;
  completedAt?: string;
  peopleFed?: number;
  rating?: number;
  feedbackNote?: string;
  qualityChecklistDone?: boolean;
  pickupPhotoUrl?: string;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  donationId?: string;
  type: "new_donation" | "claimed" | "volunteer_assigned" | "picked_up" | "delivered" | "expiring_soon" | "verification";
  title: string;
  body: string;
  isRead: boolean;
  createdAt: string;
}
