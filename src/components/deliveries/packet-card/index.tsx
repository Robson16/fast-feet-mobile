/**
 * Packet delivery card.
 *
 * Renders packet metadata, the delivery progression timeline, and an action
 * that delegates packet details handling to the caller.
 */

import { ArrowRight, Package } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

import { colors } from "@/constants/theme";
import { DeliveryPacketItem } from "@/services/packets";
import { PacketStatus } from "@/types/api";
import { formatShortDate } from "@/utils/format-date";

import { styles } from "./styles";

const TIMELINE_STEPS = ["AGUARDANDO", "RETIRADO", "ENTREGUE"] as const;

/**
 * Maps a packet status to its position in the delivery timeline.
 */
function getStepIndex(status: PacketStatus): number {
  switch (status) {
    case "AWAITING_WITHDRAWAL":
      return 0;
    case "WITHDRAWN":
    case "RETURNED":
      return 1;
    case "DELIVERED":
      return 2;
  }
}

/**
 * Properties accepted by a packet delivery card.
 */
export interface PacketCardProps {
  packet: DeliveryPacketItem;
  displayIndex: number;
  onPressDetails: (packet: DeliveryPacketItem) => void;
}

/**
 * Displays packet metadata and status progression in a delivery card.
 *
 * Returned packets retain the withdrawn timeline position and show an explicit
 * "Devolvido" badge. The details action forwards the original packet item.
 */
export function PacketCard({
  packet,
  displayIndex,
  onPressDetails,
}: PacketCardProps) {
  const currentStep = getStepIndex(packet.status);
  const formattedNumber = String(displayIndex).padStart(2, "0");
  const displayDate = formatShortDate(packet.updatedAt ?? packet.createdAt);

  return (
    <View style={styles.card}>
      <View style={styles.body}>
        <View style={styles.headerRow}>
          <View style={styles.titleGroup}>
            <Package size={22} color={colors.brand.accent} strokeWidth={2} />
            <Text style={styles.title}>Pacote {formattedNumber}</Text>

            {packet.addressNeighborhood ? (
              <View style={styles.neighborhoodBadge}>
                <Text style={styles.neighborhoodText} numberOfLines={1}>
                  {packet.addressNeighborhood}
                </Text>
              </View>
            ) : null}
          </View>

          <View style={styles.metaGroup}>
            <Text style={styles.dateText}>
              {formattedNumber ? displayDate : ""}
            </Text>
            {packet.status === "RETURNED" ? (
              <Text style={styles.returnedBadge}>Devolvido</Text>
            ) : null}
          </View>
        </View>

        <View style={styles.timelineSection}>
          <View style={styles.trackRow}>
            {TIMELINE_STEPS.map((step, index) => {
              const isCompleted = index < currentStep;
              const isCurrent = index === currentStep;
              const isFirst = index === 0;

              return (
                <View
                  key={step}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    flex: isFirst ? 0 : 1,
                  }}
                >
                  {!isFirst ? (
                    <View
                      style={[
                        styles.line,
                        index <= currentStep && styles.lineActive,
                      ]}
                    />
                  ) : null}

                  <View
                    style={[
                      styles.dot,
                      isCompleted && styles.dotCompleted,
                      isCurrent &&
                        (currentStep === 0
                          ? styles.dotCompleted
                          : styles.dotCurrent),
                    ]}
                  />
                </View>
              );
            })}
          </View>

          <View style={styles.labelsRow}>
            {TIMELINE_STEPS.map((step, index) => (
              <Text
                key={step}
                style={[
                  styles.stepLabel,
                  index <= currentStep && styles.stepLabelActive,
                ]}
              >
                {step}
              </Text>
            ))}
          </View>
        </View>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.footerButton,
          pressed && styles.footerButtonPressed,
        ]}
        onPress={() => onPressDetails(packet)}
      >
        <Text style={styles.footerText}>Detalhes</Text>
        <ArrowRight size={18} color={colors.text.title} strokeWidth={2} />
      </Pressable>
    </View>
  );
}
