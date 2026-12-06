/**
 * Deliveries home screen.
 *
 * Lists packets available to the authenticated deliverer and those assigned
 * to their active route. It also separates pending and completed packets,
 * supports neighborhood filtering, and refreshes both server queries.
 */

import { useQuery } from "@tanstack/react-query";
import { LogOut, MapPin, Search, X } from "lucide-react-native";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PacketCard } from "@/components/deliveries/packet-card";
import { colors } from "@/constants/theme";
import { useAuth } from "@/contexts/auth-context";
import {
  DeliveryPacketItem,
  listAwaitingPackets,
  listDelivererPacketsWithDetails,
} from "@/services/packets";
import {
  formatDeliverySectionLabel,
  getLocalDateKey,
} from "@/utils/format-date";

import { styles } from "./styles";

type DeliveryTab = "pending" | "done";
type PendingScope = "all" | "available" | "in_route";

/**
 * Group of completed deliveries associated with a local calendar date.
 */
interface CompletedSection {
  key: string;
  label: string;
  packets: DeliveryPacketItem[];
}

/**
 * Renders the main delivery dashboard for an authenticated deliverer.
 *
 * Uses debounced neighborhood filtering and React Query to keep available and
 * assigned packets synchronized with the server.
 */
export function DeliveriesHomeScreen() {
  const insets = useSafeAreaInsets();
  const { user, signOut } = useAuth();

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<DeliveryTab>("pending");
  const [pendingScope, setPendingScope] = useState<PendingScope>("all");
  const [neighborhoodInput, setNeighborhoodInput] = useState("");
  const [debouncedNeighborhood, setDebouncedNeighborhood] = useState("");

  useEffect(() => {
    /**
     * Debounces neighborhood input before changing the server query key.
     */
    const timer = setTimeout(() => {
      setDebouncedNeighborhood(neighborhoodInput.trim());
    }, 350);

    return () => clearTimeout(timer);
  }, [neighborhoodInput]);

  const awaitingQuery = useQuery({
    queryKey: ["packets", "awaiting", debouncedNeighborhood],
    queryFn: () =>
      listAwaitingPackets({
        page: 1,
        neighborhood: debouncedNeighborhood || undefined,
      }),
  });

  const delivererQuery = useQuery({
    queryKey: ["packets", "deliverer", 1],
    queryFn: () => listDelivererPacketsWithDetails(1),
  });

  useEffect(() => {
    if (awaitingQuery.isError || delivererQuery.isError) {
      Alert.alert(
        "Erro ao carregar entregas",
        "Não foi possível atualizar a lista de pacotes agora.",
      );
    }
  }, [awaitingQuery.isError, delivererQuery.isError]);

  const awaitingPackets = useMemo(
    () => awaitingQuery.data?.packets ?? [],
    [awaitingQuery.data],
  );
  const delivererPackets = useMemo(
    () => delivererQuery.data ?? [],
    [delivererQuery.data],
  );

  const isLoading = awaitingQuery.isPending || delivererQuery.isPending;

  /**
   * Refreshes available and assigned packet queries from the API.
   */
  async function handleRefresh() {
    setIsRefreshing(true);
    try {
      await Promise.all([awaitingQuery.refetch(), delivererQuery.refetch()]);
    } finally {
      setIsRefreshing(false);
    }
  }

  /**
   * Derives the location label from an assigned packet.
   */
  const cityLabel = useMemo(() => {
    const packetWithCity = delivererPackets.find((item) => item.addressCity);
    return packetWithCity?.addressCity ?? "Sua região";
  }, [delivererPackets]);

  const normalizedFilter = debouncedNeighborhood.toLowerCase();

  /**
   * Filters pending packets according to the active deliverer scope.
   */
  const filteredPendingPackets = useMemo(() => {
    const inRoutePackets = delivererPackets.filter((packet) => {
      if (packet.status !== "WITHDRAWN") {
        return false;
      }

      if (!normalizedFilter) {
        return true;
      }

      return (
        packet.addressNeighborhood?.toLowerCase().includes(normalizedFilter) ??
        false
      );
    });

    if (pendingScope === "available") {
      return awaitingPackets;
    }

    if (pendingScope === "in_route") {
      return inRoutePackets;
    }

    return [...inRoutePackets, ...awaitingPackets];
  }, [awaitingPackets, delivererPackets, normalizedFilter, pendingScope]);

  /**
   * Groups delivered and returned packets by their local completion date.
   */
  const completedSections = useMemo<CompletedSection[]>(() => {
    const donePackets = delivererPackets
      .filter((packet) => {
        const isDone =
          packet.status === "DELIVERED" || packet.status === "RETURNED";

        if (!isDone) {
          return false;
        }

        if (!normalizedFilter) {
          return true;
        }

        return (
          packet.addressNeighborhood
            ?.toLowerCase()
            .includes(normalizedFilter) ?? false
        );
      })
      .sort((a, b) => {
        const dateA = new Date(a.updatedAt ?? a.createdAt).getTime();
        const dateB = new Date(b.updatedAt ?? b.createdAt).getTime();
        return dateB - dateA;
      });

    const groups = new Map<string, DeliveryPacketItem[]>();

    for (const packet of donePackets) {
      const referenceDate = packet.updatedAt ?? packet.createdAt;
      const key = getLocalDateKey(referenceDate);
      const existing = groups.get(key) ?? [];
      existing.push(packet);
      groups.set(key, existing);
    }

    return Array.from(groups.entries()).map(([key, packets]) => {
      const firstDate = packets[0].updatedAt ?? packets[0].createdAt;
      return {
        key,
        label: formatDeliverySectionLabel(packets.length, firstDate),
        packets,
      };
    });
  }, [delivererPackets, normalizedFilter]);

  /**
   * Opens a summary dialog for the selected packet.
   */
  function handleOpenDetails(packet: DeliveryPacketItem) {
    Alert.alert(
      "Detalhes do Pacote",
      `ID: ${packet.id}\nStatus: ${packet.status}${
        packet.addressNeighborhood
          ? `\nBairro: ${packet.addressNeighborhood}`
          : ""
      }`,
    );
  }

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <View style={styles.topBar}>
          <View>
            <Text style={styles.welcomeText}>Bem vindo,</Text>
            <Text style={styles.userNameText}>
              {user?.name ?? "Entregador"}
            </Text>
          </View>

          <Pressable
            style={styles.logoutButton}
            onPress={signOut}
            hitSlop={8}
            accessibilityLabel="Sair da conta"
          >
            <LogOut size={20} color={colors.brand.accent} strokeWidth={2} />
          </Pressable>
        </View>

        <View style={styles.titleRow}>
          <Text style={styles.screenTitle}>Entregas</Text>

          <View style={styles.locationBadge}>
            <MapPin size={16} color={colors.brand.accent} strokeWidth={2.2} />
            <Text style={styles.locationText}>{cityLabel}</Text>
          </View>
        </View>
      </View>

      <View style={styles.searchWrapper}>
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Filtrar por bairro"
            placeholderTextColor={colors.text.muted}
            value={neighborhoodInput}
            onChangeText={setNeighborhoodInput}
            returnKeyType="search"
          />

          {neighborhoodInput.length > 0 ? (
            <Pressable
              onPress={() => setNeighborhoodInput("")}
              hitSlop={8}
              accessibilityLabel="Limpar filtro"
            >
              <X size={18} color={colors.text.muted} />
            </Pressable>
          ) : (
            <Search size={18} color={colors.text.muted} />
          )}
        </View>
      </View>

      {activeTab === "pending" ? (
        <View style={styles.filterPillsRow}>
          {(
            [
              { id: "all", label: "Todos" },
              { id: "available", label: "Disponíveis" },
              { id: "in_route", label: "Em rota" },
            ] as const
          ).map((scope) => {
            const isSelected = pendingScope === scope.id;

            return (
              <Pressable
                key={scope.id}
                style={[
                  styles.filterPill,
                  isSelected && styles.filterPillActive,
                ]}
                onPress={() => setPendingScope(scope.id)}
              >
                <Text
                  style={[
                    styles.filterPillText,
                    isSelected && styles.filterPillTextActive,
                  ]}
                >
                  {scope.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}

      <ScrollView
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={colors.brand.primary}
            colors={[colors.brand.primary]}
          />
        }
      >
        {isLoading ? (
          <View style={styles.centerState}>
            <ActivityIndicator size="large" color={colors.brand.primary} />
          </View>
        ) : activeTab === "pending" ? (
          <>
            <View style={styles.sectionDivider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>
                {filteredPendingPackets.length === 1
                  ? "1 entrega"
                  : `${filteredPendingPackets.length} entregas`}
              </Text>
              <View style={styles.dividerLine} />
            </View>

            {filteredPendingPackets.length === 0 ? (
              <View style={styles.centerState}>
                <Text style={styles.emptyTitle}>Nenhuma entrega pendente</Text>
                <Text style={styles.emptySubtitle}>
                  Não encontramos pacotes aguardando retirada ou em rota para
                  esse filtro.
                </Text>
              </View>
            ) : (
              filteredPendingPackets.map((packet, index) => (
                <PacketCard
                  key={packet.id}
                  packet={packet}
                  displayIndex={index + 1}
                  onPressDetails={handleOpenDetails}
                />
              ))
            )}
          </>
        ) : completedSections.length === 0 ? (
          <View style={styles.centerState}>
            <Text style={styles.emptyTitle}>Nenhuma entrega concluída</Text>
            <Text style={styles.emptySubtitle}>
              Suas entregas finalizadas aparecerão agrupadas aqui.
            </Text>
          </View>
        ) : (
          completedSections.map((section) => (
            <View key={section.key} style={{ gap: 14 }}>
              <View style={styles.sectionDivider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>{section.label}</Text>
                <View style={styles.dividerLine} />
              </View>

              {section.packets.map((packet, index) => (
                <PacketCard
                  key={packet.id}
                  packet={packet}
                  displayIndex={index + 1}
                  onPressDetails={handleOpenDetails}
                />
              ))}
            </View>
          ))
        )}
      </ScrollView>

      <View
        style={[
          styles.bottomTabs,
          { paddingBottom: Math.max(insets.bottom, 0) },
        ]}
      >
        <Pressable
          style={[
            styles.tabButton,
            activeTab === "pending" && styles.tabButtonActive,
          ]}
          onPress={() => setActiveTab("pending")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "pending" && styles.tabTextActive,
            ]}
          >
            Pendentes
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.tabButton,
            activeTab === "done" && styles.tabButtonActive,
          ]}
          onPress={() => setActiveTab("done")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "done" && styles.tabTextActive,
            ]}
          >
            Feitas
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
