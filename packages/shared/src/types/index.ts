// ── Order (Customer App) ──
// Derived from OpenAPI Order schema

export type OrderStatus =
  | 'placed'
  | 'assigned'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'returned';

export interface Sku {
  code: string;
  name: string;
  qty: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  address: string;
  amountPaise: number;
  sku: Sku;
  status: OrderStatus;
  placedAt: string;
  eta: string | null;
}

// ── TripStop (Driver App) ──
// Derived from OpenAPI TripStop schema — separate entity, NOT an Order subtype

export type TripStatus = 'pending' | 'active' | 'done' | 'skipped';

export interface TripStop {
  seq: number;
  orderId: string;
  driverId: string;
  customerName: string;
  sku: string;
  address: string;
  distanceKm: number;
  status: TripStatus;
  etaMin: number | null;
}

// ── PendingAction (Admin App) ──
// Derived from OpenAPI PendingAction schema — separate entity, NOT an Order subtype

export type ActionCategory =
  | 'mi_empty'
  | 'mi_full'
  | 'cash'
  | 'prior_delivery'
  | 'unassigned'
  | 'verification'
  | 'branch_assign'
  | 'kyc';

export type Priority = 'low' | 'med' | 'high' | 'breached';

export type ActionType = 'approve' | 'route' | 'decide' | 'assign' | 'remind' | 'review';

export interface PendingAction {
  id: string;
  adminId: string;
  category: ActionCategory;
  summary: string;
  priority: Priority;
  ageMinutes: number;
  slaMinutes: number;
  action: ActionType;
}

// ── CardModel ──
// Shared UI model that OrderCard renders. Each API shape maps into this.
// This is the "order-like row" the brief describes.

export interface BadgeConfig {
  label: string;
  color: string;
}

export interface CardModel {
  key: string;
  title: string;
  subtitle: string;
  badge: BadgeConfig;
  /** Right-side detail: date, ETA, ID, etc. */
  detail: string;
  /** Optional secondary badge (action chip for admin) */
  actionBadge?: BadgeConfig;
  /** Optional warning text (SLA breach) */
  warning?: string;
  /** Optional leading indicator (sequence number for driver) */
  leadingIndicator?: { label: string; color: string };
  /** Highlight border (active stop, out-for-delivery, breached SLA) */
  isHighlighted?: boolean;
}
