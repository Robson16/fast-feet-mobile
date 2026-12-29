import { useQuery } from "@tanstack/react-query";
import { ImageOff, RefreshCw } from "lucide-react-native";
import { useState } from "react";
import { ActivityIndicator, Image, Pressable, Text, View } from "react-native";

import { colors } from "@/constants/theme";
import { getPacketDeliveryPhoto } from "@/services/packets";

import { styles } from "./styles";

/**
 * Properties required to load and render a packet's delivery proof photo.
 */
export interface DeliveryPhotoViewerProps {
  packetId: string;
}

/**
 * Fetches and renders the temporary presigned proof photo for a delivered
 * packet.
 *
 * Allows retrying when the request fails or the temporary URL expires.
 */
export function DeliveryPhotoViewer({ packetId }: DeliveryPhotoViewerProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const { data, isPending, isError, isFetching, refetch } = useQuery({
    queryKey: ["packets", packetId, "delivery-photo"],
    queryFn: () => getPacketDeliveryPhoto(packetId),
    staleTime: 60_000,
    retry: 1,
  });

  const photoUrl = data?.url;

  function handleRetry() {
    setFailedUrl(null);
    void refetch();
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Comprovante de entrega</Text>

      {isPending ? (
        <View style={styles.stateContainer}>
          <ActivityIndicator color={colors.brand.primary} />
          <Text style={styles.stateText}>Carregando comprovante...</Text>
        </View>
      ) : isError || !photoUrl || failedUrl === photoUrl ? (
        <View style={styles.stateContainer}>
          <ImageOff size={28} color={colors.text.muted} strokeWidth={1.75} />
          <Text style={styles.stateText}>
            Não foi possível carregar a foto do comprovante.
          </Text>
          <Pressable
            style={({ pressed }) => [
              styles.retryButton,
              pressed && styles.retryButtonPressed,
              isFetching && styles.retryButtonDisabled,
            ]}
            onPress={handleRetry}
            disabled={isFetching}
            accessibilityRole="button"
            accessibilityLabel="Tentar carregar comprovante novamente"
          >
            <RefreshCw size={16} color={colors.brand.primary} strokeWidth={2} />
            <Text style={styles.retryText}>
              {isFetching ? "Atualizando..." : "Tentar novamente"}
            </Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: photoUrl }}
            style={styles.image}
            resizeMode="cover"
            accessibilityLabel="Foto do comprovante de entrega"
            onError={() => setFailedUrl(photoUrl)}
          />
          {data.expiresIn ? (
            <Text style={styles.hint}>
              Link temporário (válido por cerca de{" "}
              {Math.max(1, Math.round(data.expiresIn / 60))} min).
            </Text>
          ) : null}
        </View>
      )}
    </View>
  );
}
