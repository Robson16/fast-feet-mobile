/**
 * Packet API operations.
 *
 * Provides functions for listing, filtering, retrieving, withdrawing,
 * confirming delivery, and fetching delivery proof photos for packets.
 * Detailed packet requests are combined or gracefully degraded when a single
 * packet cannot be loaded.
 */

import { api } from "@/services/api";
import {
  DeliveryPhotoResponseDto,
  PacketDetailsDto,
  PacketDetailsResponseDto,
  PacketEnvelopeResponseDto,
  PacketListResponseDto,
  PacketResponseDto,
} from "@/types/api";
import { AllowedDeliveryMimeType } from "@/utils/delivery-photo";

/**
 * Delivery packet item enriched with optional location and recipient labels.
 *
 * Detailed fields may be absent when enrichment requests fail.
 */
export interface DeliveryPacketItem extends PacketResponseDto {
  recipient?: string;
  addressNeighborhood?: string;
  addressCity?: string;
  addressState?: string;
}

/**
 * Filters accepted when listing packets awaiting withdrawal.
 */
export interface ListAwaitingPacketsParams {
  page?: number;
  state?: string;
  city?: string;
  neighborhood?: string;
}

/**
 * Validated image metadata required to upload a delivery proof photo.
 */
export interface DeliverPacketPhotoInput {
  uri: string;
  mimeType: AllowedDeliveryMimeType;
  extension: "jpg" | "png" | "webp";
}

/**
 * Fetches packets awaiting withdrawal at the distribution center.
 *
 * Defaults to the first page and omits empty location filters from the API
 * request. Neighborhood values are trimmed before submission.
 *
 * @param params - Optional pagination and location filters.
 * @returns A paginated response containing packets available for withdrawal.
 * @throws {@link Error} When the API request fails.
 */
export async function listAwaitingPackets(
  params: ListAwaitingPacketsParams = {},
): Promise<PacketListResponseDto> {
  const response = await api.get<PacketListResponseDto>("/packets/awaiting", {
    params: {
      page: params.page ?? 1,
      ...(params.state ? { state: params.state } : {}),
      ...(params.city ? { city: params.city } : {}),
      ...(params.neighborhood?.trim()
        ? { neighborhood: params.neighborhood.trim() }
        : {}),
    },
  });

  return response.data;
}

/**
 * Fetches full details for a packet.
 *
 * @param packetId - Unique identifier of the packet to retrieve.
 * @returns The detailed packet data returned by the API.
 * @throws {@link Error} When the packet does not exist or the API request
 * fails.
 */
export async function getPacketDetails(
  packetId: string,
): Promise<PacketDetailsDto> {
  const response = await api.get<PacketDetailsResponseDto>(
    `/packets/${packetId}`,
  );

  return response.data.packet;
}

/**
 * Fetches the authenticated deliverer's packets and hydrates address details
 * so neighborhood filtering and city display work on the client.
 *
 * Each packet detail request is best-effort: when one request fails, the
 * original base packet is kept in the returned collection.
 *
 * @param page - Page number to request. Defaults to the first page.
 * @returns A collection of packets, enriched with available recipient and
 * address details.
 * @throws {@link Error} When the initial deliverer packet request fails.
 */
export async function listDelivererPacketsWithDetails(
  page = 1,
): Promise<DeliveryPacketItem[]> {
  const response = await api.get<PacketListResponseDto>("/deliverer/packets", {
    params: { page },
  });

  const detailedPackets = await Promise.all(
    response.data.packets.map(async (packet) => {
      try {
        return await getPacketDetails(packet.id);
      } catch {
        return packet;
      }
    }),
  );

  return detailedPackets;
}

/**
 * Assigns the authenticated deliverer to a packet awaiting withdrawal.
 *
 * @param packetId - Unique identifier of the packet to withdraw.
 * @returns The updated packet in the API response envelope.
 * @throws {@link Error} When the API request fails or the packet cannot be
 * withdrawn.
 */
export async function withdrawPacket(
  packetId: string,
): Promise<PacketEnvelopeResponseDto> {
  const response = await api.post<PacketEnvelopeResponseDto>(
    `/packets/${packetId}/withdrawal`,
  );

  return response.data;
}

/**
 * Uploads a validated delivery proof photo and marks a withdrawn packet as
 * delivered.
 *
 * Accepts explicit MIME type and extension metadata so Android `content://`
 * URIs without file extensions are uploaded accurately.
 *
 * @param packetId - Unique identifier of the packet to mark as delivered.
 * @param photo - Validated photo URI, MIME type, and file extension.
 * @returns The updated packet in the API response envelope.
 * @throws {@link Error} When the upload fails, times out, or the packet
 * cannot be marked as delivered.
 */
export async function deliverPacket(
  packetId: string,
  photo: DeliverPacketPhotoInput,
): Promise<PacketEnvelopeResponseDto> {
  const formData = new FormData();
  formData.append("file", {
    uri: photo.uri,
    name: `delivery-${packetId}.${photo.extension}`,
    type: photo.mimeType,
  } as unknown as Blob);

  const response = await api.post<PacketEnvelopeResponseDto>(
    `/packets/${packetId}/delivered`,
    formData,
    { timeout: 30000 },
  );

  return response.data;
}

/**
 * Retrieves the temporary presigned URL for a delivered packet's proof photo.
 *
 * @param packetId - Unique identifier of the delivered packet.
 * @returns Presigned photo URL and its expiration time in seconds.
 * @throws {@link Error} When the packet has no proof photo or the API request
 * fails.
 */
export async function getPacketDeliveryPhoto(
  packetId: string,
): Promise<DeliveryPhotoResponseDto> {
  const response = await api.get<DeliveryPhotoResponseDto>(
    `/packets/${packetId}/delivery-photo`,
  );

  return response.data;
}
