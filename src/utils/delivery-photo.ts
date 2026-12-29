import { File } from "expo-file-system";

export const MAX_DELIVERY_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_MIME_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const;

export type AllowedDeliveryMimeType = keyof typeof ALLOWED_MIME_TYPES;

export interface DeliveryPhotoCandidate {
  uri: string;
  mimeType?: string | null;
  fileName?: string | null;
  fileSize?: number | null;
}

export interface ValidatedDeliveryPhoto {
  uri: string;
  mimeType: AllowedDeliveryMimeType;
  extension: (typeof ALLOWED_MIME_TYPES)[AllowedDeliveryMimeType];
  size: number | null;
}

export type DeliveryPhotoValidationResult =
  { ok: true; photo: ValidatedDeliveryPhoto } | { ok: false; message: string };

function inferMimeTypeFromPath(
  path?: string | null,
): AllowedDeliveryMimeType | null {
  if (!path) return null;

  const cleanPath = path.split("?")[0].split("#")[0];
  const ext = cleanPath.split(".").pop()?.toLowerCase();

  switch (ext) {
    case "jpg":
    case "jpeg":
      return "image/jpeg";
    case "png":
      return "image/png";
    case "webp":
      return "image/webp";
    default:
      return null;
  }
}

function normalizeMimeType(
  rawMimeType?: string | null,
): AllowedDeliveryMimeType | null {
  if (!rawMimeType) return null;

  const normalized = rawMimeType.toLowerCase().trim();

  if (normalized === "image/jpg") return "image/jpeg";

  if (normalized in ALLOWED_MIME_TYPES) {
    return normalized as AllowedDeliveryMimeType;
  }

  return null;
}

function resolveFileSize(
  uri: string,
  knownSize?: number | null,
): number | null {
  if (typeof knownSize === "number" && knownSize >= 0) {
    return knownSize;
  }

  try {
    const file = new File(uri);
    return typeof file.size === "number" ? file.size : null;
  } catch {
    return null;
  }
}

/**
 * Validates format (JPEG, PNG, WebP) and max size (5 MB) before upload.
 */
export function validateDeliveryPhoto(
  candidate: DeliveryPhotoCandidate,
): DeliveryPhotoValidationResult {
  const mimeType =
    normalizeMimeType(candidate.mimeType) ??
    inferMimeTypeFromPath(candidate.fileName) ??
    inferMimeTypeFromPath(candidate.uri);

  if (!mimeType) {
    return {
      ok: false,
      message: "Formato inválido. Escolha uma imagem JPEG, PNG ou WebP.",
    };
  }

  const size = resolveFileSize(candidate.uri, candidate.fileSize);

  if (size !== null && size > MAX_DELIVERY_PHOTO_BYTES) {
    return {
      ok: false,
      message: "A foto ultrapassou o limite de 5 MB. Escolha outra imagem.",
    };
  }

  return {
    ok: true,
    photo: {
      uri: candidate.uri,
      mimeType,
      extension: ALLOWED_MIME_TYPES[mimeType],
      size,
    },
  };
}
