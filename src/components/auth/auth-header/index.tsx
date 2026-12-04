import { View } from "react-native";

import BgWatermark from "@/assets/images/bg-watermark.svg";
import LogoSymbol from "@/assets/images/logo-symbol.svg";
import LogoWordMark from "@/assets/images/logo-wordmark.svg";

import { styles } from "./styles";

export function AuthHeader() {
  return (
    <>
      <View style={styles.watermarkWrapper} pointerEvents="none">
        <BgWatermark width={260} height={260} />
      </View>

      <View style={styles.headerRow}>
        <LogoSymbol width={32} height={32} />
        <LogoWordMark width={104} height={20} />
      </View>
    </>
  );
}
