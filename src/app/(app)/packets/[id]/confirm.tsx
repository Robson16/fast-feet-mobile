import { useLocalSearchParams } from "expo-router";

import { PacketConfirmScreen } from "@/screens/deliveries/confirm";

export default function PacketConfirmRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <PacketConfirmScreen packetId={id} />;
}
