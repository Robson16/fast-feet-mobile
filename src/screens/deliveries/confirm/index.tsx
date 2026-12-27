import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import { ArrowLeft, Camera, RotateCcw } from "lucide-react-native";
import { useCallback, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PacketSuccessOverlay } from "@/components/deliveries/packet-success-overlay";
import { Button } from "@/components/ui/button";
import { colors } from "@/constants/theme";
import { deliverPacket } from "@/services/packets";

import { styles } from "./styles";

interface PacketConfirmScreenProps {
  packetId: string;
}

function getDeliveryErrorMessage(error: unknown): string {
  if (!isAxiosError(error)) {
    return "Não foi possível enviar a foto agora. Tente novamente.";
  }

  switch (error.response?.status) {
    case 400:
      return "A imagem enviada é inválida. Tire outra foto em JPEG, PNG ou WebP.";
    case 403:
      return "Apenas o entregador que retirou este pacote pode confirmar a entrega.";
    case 404:
      return "Pacote não encontrado.";
    case 409:
      return "Este pacote já foi entregue ou não está mais em rota.";
    case 413:
      return "A foto ultrapassou o limite de 5 MB. Tente tirar uma nova foto.";
    case 500:
      return "Ocorreu um erro interno no servidor ao salvar a foto. Tente novamente mais tarde.";
    default:
      return "Verifique sua conexão e tente enviar novamente.";
  }
}

export function PacketConfirmScreen({ packetId }: PacketConfirmScreenProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const hasDismissedRef = useRef(false);

  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [showSuccessOverlay, setShowSuccessOverlay] = useState(false);

  async function handleTakePhoto() {
    if (!cameraRef.current || !isCameraReady || isCapturing) {
      return;
    }

    try {
      setIsCapturing(true);
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.7,
      });

      if (photo?.uri) {
        setPhotoUri(photo.uri);
      }
    } catch {
      Alert.alert(
        "Erro ao capturar foto",
        "Não foi possível tirar a foto agora. Tente novamente.",
      );
    } finally {
      setIsCapturing(false);
    }
  }

  function handleRetakePhoto() {
    setIsCameraReady(false);
    setPhotoUri(null);
  }

  const deliverMutation = useMutation({
    mutationFn: (uri: string) => deliverPacket(packetId, uri),
    onSuccess: async () => {
      hasDismissedRef.current = false;
      setShowSuccessOverlay(true);
      await queryClient.invalidateQueries({ queryKey: ["packets"] });
    },
    onError: (error) => {
      Alert.alert("Erro ao confirmar entrega", getDeliveryErrorMessage(error));
    },
  });

  function handleSendPhoto() {
    if (!photoUri || deliverMutation.isPending) {
      return;
    }

    deliverMutation.mutate(photoUri);
  }

  const handleSuccessDismiss = useCallback(() => {
    if (hasDismissedRef.current) {
      return;
    }

    hasDismissedRef.current = true;
    setShowSuccessOverlay(false);
    router.back();
  }, [router]);

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
          disabled={deliverMutation.isPending}
          hitSlop={8}
          accessibilityLabel="Voltar para detalhes"
        >
          <ArrowLeft size={20} color={colors.text.inverse} strokeWidth={2} />
        </Pressable>

        <Text style={styles.headerTitle}>Confirmar</Text>

        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.content}>
        <View style={styles.previewContainer}>
          {!permission ? (
            <View style={styles.permissionContainer}>
              <ActivityIndicator color={colors.text.inverse} />
            </View>
          ) : !permission.granted ? (
            <View style={styles.permissionContainer}>
              <Text style={styles.permissionTitle}>Acesso à câmera</Text>
              <Text style={styles.permissionDescription}>
                {permission.canAskAgain
                  ? "Precisamos da sua câmera para tirar a foto de confirmação da entrega."
                  : "A permissão da câmera foi negada. Ative-a nas configurações do aparelho para continuar."}
              </Text>
              {permission.canAskAgain ? (
                <Button onPress={requestPermission} title="Permitir câmera" />
              ) : null}
            </View>
          ) : (
            <>
              {photoUri ? (
                <Image
                  source={{ uri: photoUri }}
                  style={styles.media}
                  resizeMode="cover"
                />
              ) : (
                <CameraView
                  ref={cameraRef}
                  style={styles.media}
                  facing="back"
                  onCameraReady={() => setIsCameraReady(true)}
                  onMountError={() =>
                    Alert.alert(
                      "Erro na câmera",
                      "Não foi possível iniciar a câmera neste dispositivo.",
                    )
                  }
                />
              )}

              <Pressable
                style={styles.shutterButton}
                onPress={photoUri ? handleRetakePhoto : handleTakePhoto}
                disabled={
                  deliverMutation.isPending ||
                  (!photoUri && (!isCameraReady || isCapturing))
                }
                accessibilityRole="button"
                accessibilityLabel={photoUri ? "Refazer foto" : "Tirar foto"}
              >
                {isCapturing ? (
                  <ActivityIndicator color={colors.text.inverse} />
                ) : photoUri ? (
                  <RotateCcw
                    size={26}
                    color={colors.text.inverse}
                    strokeWidth={2}
                  />
                ) : (
                  <Camera
                    size={26}
                    color={colors.text.inverse}
                    strokeWidth={2}
                  />
                )}
              </Pressable>
            </>
          )}
        </View>

        <Text style={styles.helperText}>
          Tire uma foto do pacote com a assinatura do destinatário
        </Text>
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
        <Button
          title="Enviar foto"
          disabled={!photoUri}
          isLoading={deliverMutation.isPending}
          onPress={handleSendPhoto}
        />
      </View>

      <PacketSuccessOverlay
        visible={showSuccessOverlay}
        title="Foto enviada!"
        subtitle="Pacote entregue."
        onDismiss={handleSuccessDismiss}
      />
    </View>
  );
}
