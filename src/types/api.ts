/**
 * API data contracts.
 *
 * Mirrors the DTOs exposed by the fast-feet-api, including authentication,
 * user, packet, and notification request and response types. UserRole
 * distinguishes ADMIN, DELIVERER, and RECIPIENT users for role-based navigation
 * and feature access.
 */

export type UserRole = "ADMIN" | "DELIVERER" | "RECIPIENT";

/**
 * Status assigned to a delivery packet throughout its lifecycle.
 */
export type PacketStatus =
  "AWAITING_WITHDRAWAL" | "WITHDRAWN" | "DELIVERED" | "RETURNED";

/**
 * Credentials submitted during authentication.
 */
export interface AuthenticateRequest {
  cpf: string;
  password: string;
}

/**
 * Response returned after successful authentication.
 */
export interface AuthenticateResponseDto {
  access_token: string;
}

/**
 * Payload used to register a new account.
 */
export interface RegisterAccountRequest {
  name: string;
  cpf: string;
  email: string;
  password: string;
}

/**
 * Public user data returned by account and profile endpoints.
 */
export interface UserResponseDto {
  id: string;
  name: string;
  cpf: string;
  email: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string | null;
}

/**
 * User details response envelope.
 */
export interface UserDetailsResponseDto {
  user: UserResponseDto;
}

/**
 * Editable profile fields submitted by the user.
 */
export interface EditProfileRequest {
  name?: string;
  email?: string;
}

/**
 * Password change credentials.
 */
export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

/**
 * Base packet data returned by packet endpoints.
 */
export interface PacketResponseDto {
  id: string;
  destinationId: string;
  delivererId: string | null;
  status: PacketStatus;
  createdAt: string;
  updatedAt: string | null;
}

/**
 * Single packet response envelope.
 */
export interface PacketEnvelopeResponseDto {
  packet: PacketResponseDto;
}

/**
 * Paginated packet collection response.
 */
export interface PacketListResponseDto {
  packets: PacketResponseDto[];
  page: number;
  perPage: number;
}

/**
 * Detailed packet data, including recipient and delivery address.
 */
export interface PacketDetailsDto extends PacketResponseDto {
  recipientId: string;
  recipient: string;
  addressStreet: string;
  addressNumber: string;
  addressComplement: string;
  addressZipCode: string;
  addressNeighborhood: string;
  addressCity: string;
  addressState: string;
  addressCountry: string | null;
  latitude: number;
  longitude: number;
}

/**
 * Detailed packet response envelope.
 */
export interface PacketDetailsResponseDto {
  packet: PacketDetailsDto;
}

/**
 * Signed delivery photo URL and expiration metadata.
 */
export interface DeliveryPhotoResponseDto {
  url: string;
  expiresIn: number;
}

/**
 * Notification delivered to a recipient.
 */
export interface NotificationResponseDto {
  id: string;
  recipientId: string;
  packetId: string;
  title: string;
  content: string;
  readAt: string | null;
  createdAt: string;
}

/**
 * Notification collection response envelope.
 */
export interface NotificationListResponseDto {
  notifications: NotificationResponseDto[];
}

/**
 * Pagination and filter options for packet notifications and lists.
 */
export interface ListPacketsQuery {
  page?: number;
}

export interface ListAwaitingPacketsQuery {
  page?: number;
  neighborhood?: string;
  city?: string;
  state?: string;
}

export interface ListNearbyPacketsQuery {
  page?: number;
  distance?: number;
  latitude: number;
  longitude: number;
}

export interface ListNotificationsQuery {
  page?: number;
  unreadOnly?: boolean;
}
