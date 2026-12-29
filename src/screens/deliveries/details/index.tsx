import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { ArrowLeft, ClipboardList, Info } from "lucide-react-native";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { DeliveryPhotoViewer } from "@/components/deliveries/delivery-photo-viewer";
import { PacketSuccessOverlay } from "@/components/deliveries/packet-success-overlay";
import { Button } from "@/components/ui/button";
import { colors } from "@/constants/theme";
import { getPacketDetails, withdrawPacket } from "@/services/packets";
import { PacketStatus } from "@/types/api";
import { formatShortDate } from "@/utils/format-date";

import { styles } from "./styles";

/**
 * Packet details screen.
 *
 * Loads packet information, displays its address, current status, lifecycle
 * dates, and delivery proof photo when delivered. Also lets the deliverer
 * withdraw awaiting packets or confirm delivery for withdrawn packets.
 */

/**
 * Properties required to load and display a packet's details.
 */
interface PacketDetailsScreenProps {
  packetId: string;
}

/**
 * User-facing labels for each packet lifecycle status.
 */
const STATUS_LABELS: Record<PacketStatus, string> = {
  AWAITING_WITHDRAWAL: "Aguardando",
  WITHDRAWN: "Retirado",
  DELIVERED: "Entregue",
  RETURNED: "Devolvido",
};

/**
 * Displays packet information and actions for awaiting, withdrawn, or
 * delivered packets.
 */
export function PacketDetailsScreen({ packetId }: PacketDetailsScreenProps) {
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();
  const router = useRouter();

  const [showWithdrawnOverlay, setShowWithdrawnOverlay] = useState(false);

  const packetQuery = useQuery({
    queryKey: ["packets", "details", packetId],
    queryFn: () => getPacketDetails(packetId),
    enabled: Boolean(packetId),
  });

  const withdrawMutation = useMutation({
    mutationFn: () => withdrawPacket(packetId),
    onSuccess: async () => {
      setShowWithdrawnOverlay(true);
      await queryClient.invalidateQueries({ queryKey: ["packets"] });
    },
    onError: () => {
      Alert.alert(
        "Não foi possível retirar",
        "Esse pacote pode já ter sido retirado por outro entregador.",
      );
    },
  });

  if (packetQuery.isPending) {
    return (
      <View style={styles.centerState}>
        <ActivityIndicator size="large" color={colors.brand.primary} />
      </View>
    );
  }

  const packet = packetQuery.data;

  if (packetQuery.isError || !packet) {
    return (
      <View style={styles.centerState}>
        <Text style={styles.errorTitle}>Pacote não encontrado</Text>
        <Text style={styles.errorSubtitle}>
          Não foi possível carregar os dados desta entrega no momento.
        </Text>
      </View>
    );
  }

  const statusLabel = STATUS_LABELS[packet.status];
  const withdrawnDate =
    packet.status === "WITHDRAWN" && packet.updatedAt
      ? formatShortDate(packet.updatedAt)
      : "--/--/----";
  const deliveredDate =
    (packet.status === "DELIVERED" || packet.status === "RETURNED") &&
    packet.updatedAt
      ? formatShortDate(packet.updatedAt)
      : "--/--/----";

  const hasFooter =
    packet.status === "AWAITING_WITHDRAWAL" || packet.status === "WITHDRAWN";

  return (
    <View
      style={[styles.screen, !hasFooter && { paddingBottom: insets.bottom }]}
    >
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
          hitSlop={8}
          accessibilityLabel="Voltar para lista"
        >
          <ArrowLeft size={20} color={colors.text.inverse} strokeWidth={2} />
        </Pressable>

        <Text style={styles.headerTitle}>Detalhes</Text>

        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.contentWrapper}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <ClipboardList
                size={20}
                color={colors.brand.accent}
                strokeWidth={2}
              />
              <Text style={styles.cardTitle}>Dados</Text>
            </View>

            <View style={styles.infoGroup}>
              <Text style={styles.infoLabel}>Destinatário</Text>
              <Text style={styles.infoValue}>{packet.recipient}</Text>
            </View>

            <View style={styles.infoGroup}>
              <Text style={styles.infoLabel}>Endereço</Text>
              <Text style={styles.infoValue}>
                {packet.addressStreet}, {packet.addressNumber}
                {packet.addressComplement
                  ? ` - ${packet.addressComplement}`
                  : ""}
              </Text>
              <Text style={styles.infoValue}>
                {`${packet.addressNeighborhood}, ${packet.addressCity} - ${packet.addressState}`}
              </Text>
              <Text style={styles.infoValue}>{packet.addressZipCode}</Text>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Info size={20} color={colors.brand.accent} strokeWidth={2} />
              <Text style={styles.cardTitle}>Situação</Text>
            </View>

            <View style={styles.gridRow}>
              <View style={styles.gridColumn}>
                <Text style={styles.infoLabel}>Status</Text>
                <Text style={styles.infoValue}>{statusLabel}</Text>
              </View>

              <View style={styles.gridColumn}>
                <Text style={styles.infoLabel}>Postado em</Text>
                <Text style={styles.infoValue}>
                  {formatShortDate(packet.createdAt)}
                </Text>
              </View>
            </View>

            <View style={styles.gridRow}>
              <View style={styles.gridColumn}>
                <Text style={styles.infoLabel}>Data de retirada</Text>
                <Text style={styles.infoValue}>{withdrawnDate}</Text>
              </View>

              <View style={styles.gridColumn}>
                <Text style={styles.infoLabel}>Data de entrega</Text>
                <Text style={styles.infoValue}>{deliveredDate}</Text>
              </View>
            </View>
          </View>

          {packet.status === "DELIVERED" ? (
            <DeliveryPhotoViewer packetId={packet.id} />
          ) : null}
        </ScrollView>
      </View>

      {hasFooter ? (
        <View style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
          <Button
            title={
              packet.status === "AWAITING_WITHDRAWAL"
                ? "Retirar pacote"
                : "Confirmar entrega"
            }
            isLoading={
              packet.status === "AWAITING_WITHDRAWAL"
                ? withdrawMutation.isPending
                : false
            }
            onPress={() =>
              packet.status === "AWAITING_WITHDRAWAL"
                ? withdrawMutation.mutate()
                : router.push({
                    pathname: "/packets/[id]/confirm",
                    params: { id: packet.id },
                  })
            }
          />
        </View>
      ) : null}

      <PacketSuccessOverlay
        visible={showWithdrawnOverlay}
        onDismiss={() => setShowWithdrawnOverlay(false)}
      />
    </View>
  );
}
