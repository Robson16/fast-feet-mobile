import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import {
  ArrowLeft,
  Camera,
  Image as ImageIcon,
  RotateCcw,
} from "lucide-react-native";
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
import {
  ValidatedDeliveryPhoto,
  validateDeliveryPhoto,
} from "@/utils/delivery-photo";

import { styles } from "./styles";

interface PacketConfirmScreenProps {
  packetId: string;
}

function getDeliveryErrorMessage(error: unknown): string {
  if (!isAxiosError(error)) {
    return "Não foi possível enviar a foto agora. Tente novamente.";
  }

  if (error.code === "ECONNABORTED") {
    return "O envio da foto demorou mais que o esperado. Tente novamente.";
  }

  if (error.response && error.response.status >= 500) {
    return "Ocorreu um erro interno no servidor ao salvar a foto. Tente novamente mais tarde.";
  }

  switch (error.response?.status) {
    case 400:
      return "A imagem enviada é inválida. Tire ou escolha outra foto em JPEG, PNG ou WebP.";
    case 403:
      return "Apenas o entregador que retirou este pacote pode confirmar a entrega.";
    case 404:
      return "Pacote não encontrado.";
    case 409:
      return "Este pacote já foi entregue ou não está mais em rota.";
    case 413:
      return "A foto ultrapassou o limite de 5 MB. Tente outra imagem.";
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

  const [selectedPhoto, setSelectedPhoto] =
    useState<ValidatedDeliveryPhoto | null>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [isPicking, setIsPicking] = useState(false);
  const [showSuccessOverlay, setShowSuccessOverlay] = useState(false);

  const deliverMutation = useMutation({
    mutationFn: (photo: ValidatedDeliveryPhoto) =>
      deliverPacket(packetId, photo),
    onSuccess: async () => {
      hasDismissedRef.current = false;
      setShowSuccessOverlay(true);
      await queryClient.invalidateQueries({ queryKey: ["packets"] });
    },
    onError: (error) => {
      Alert.alert("Erro ao confirmar entrega", getDeliveryErrorMessage(error));
    },
  });

  const isBusy = deliverMutation.isPending || isCapturing || isPicking;

  async function handleTakePhoto() {
    if (!cameraRef.current || !isCameraReady || isBusy) {
      return;
    }

    try {
      setIsCapturing(true);
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.7,
      });

      if (!photo?.uri) {
        return;
      }

      const validation = validateDeliveryPhoto({ uri: photo.uri });

      if (!validation.ok) {
        Alert.alert("Foto inválida", validation.message);
        return;
      }

      setSelectedPhoto(validation.photo);
    } catch {
      Alert.alert(
        "Erro ao capturar foto",
        "Não foi possível tirar a foto agora. Tente novamente.",
      );
    } finally {
      setIsCapturing(false);
    }
  }

  async function handlePickFromGallery() {
    if (isBusy) {
      return;
    }

    try {
      setIsPicking(true);
      const mediaPermission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!mediaPermission.granted) {
        Alert.alert(
          "Permissão necessária",
          "Permita o acesso à galeria para selecionar uma foto de comprovante.",
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        quality: 1,
      });

      if (result.canceled) {
        return;
      }

      const asset = result.assets?.[0];
      if (!asset?.uri) {
        return;
      }

      const validation = validateDeliveryPhoto({
        uri: asset.uri,
        mimeType: asset.mimeType,
        fileName: asset.fileName,
        fileSize: asset.fileSize,
      });

      if (!validation.ok) {
        Alert.alert("Imagem inválida", validation.message);
        return;
      }

      setSelectedPhoto(validation.photo);
    } catch {
      Alert.alert(
        "Erro ao abrir galeria",
        "Não foi possível selecionar uma imagem agora. Tente novamente.",
      );
    } finally {
      setIsPicking(false);
    }
  }

  function handleRetakePhoto() {
    setIsCameraReady(false);
    setSelectedPhoto(null);
  }

  function handleSendPhoto() {
    if (!selectedPhoto || isBusy) {
      return;
    }

    deliverMutation.mutate(selectedPhoto);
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
          disabled={isBusy}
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
          {selectedPhoto ? (
            <Image
              source={{ uri: selectedPhoto.uri }}
              style={styles.media}
              resizeMode="cover"
              accessibilityLabel="Pré-visualização do comprovante de entrega"
            />
          ) : !permission ? (
            <View style={styles.permissionContainer}>
              <ActivityIndicator color={colors.text.inverse} />
            </View>
          ) : !permission.granted ? (
            <View style={styles.permissionContainer}>
              <Text style={styles.permissionTitle}>Acesso à câmera</Text>
              <Text style={styles.permissionDescription}>
                {permission.canAskAgain
                  ? "Precisamos da sua câmera para tirar a foto de confirmação da entrega, ou você pode escolher uma imagem da galeria."
                  : "A permissão da câmera foi negada. Ative-a nas configurações do aparelho ou escolha uma imagem da galeria."}
              </Text>
              {permission.canAskAgain ? (
                <Button
                  onPress={requestPermission}
                  title="Permitir câmera"
                  disabled={isBusy}
                />
              ) : null}
              <Pressable
                style={styles.galleryPermissionButton}
                onPress={handlePickFromGallery}
                disabled={isBusy}
                accessibilityRole="button"
                accessibilityLabel="Escolher foto da galeria"
              >
                <ImageIcon
                  size={18}
                  color={colors.text.inverse}
                  strokeWidth={2}
                />
                <Text style={styles.galleryPermissionButtonText}>
                  Escolher da galeria
                </Text>
              </Pressable>
            </View>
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

          {selectedPhoto || permission?.granted ? (
            <View style={styles.actionsRow}>
              <View style={styles.actionSpacer} />

              <Pressable
                style={styles.shutterButton}
                onPress={selectedPhoto ? handleRetakePhoto : handleTakePhoto}
                disabled={isBusy || (!selectedPhoto && !isCameraReady)}
                accessibilityRole="button"
                accessibilityLabel={
                  selectedPhoto ? "Refazer foto" : "Tirar foto"
                }
              >
                {isCapturing ? (
                  <ActivityIndicator color={colors.text.inverse} />
                ) : selectedPhoto ? (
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

              <Pressable
                style={[
                  styles.galleryButton,
                  isBusy && styles.galleryButtonDisabled,
                ]}
                onPress={handlePickFromGallery}
                disabled={isBusy}
                accessibilityRole="button"
                accessibilityLabel={
                  selectedPhoto
                    ? "Trocar imagem pela galeria"
                    : "Escolher foto da galeria"
                }
              >
                {isPicking ? (
                  <ActivityIndicator color={colors.text.inverse} size="small" />
                ) : (
                  <ImageIcon
                    size={22}
                    color={colors.text.inverse}
                    strokeWidth={2}
                  />
                )}
              </Pressable>
            </View>
          ) : null}
        </View>

        <Text style={styles.helperText}>
          Tire ou escolha uma foto do pacote com a assinatura do destinatário
        </Text>
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
        <Button
          title="Enviar foto"
          disabled={!selectedPhoto || isCapturing || isPicking}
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
