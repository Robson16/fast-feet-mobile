import { useLocalSearchParams } from "expo-router";

import { PacketDetailsScreen } from "@/screens/deliveries/details";

export default function PacketsRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <PacketDetailsScreen packetId={id} />;
}
