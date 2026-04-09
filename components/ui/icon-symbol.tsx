import { Ionicons } from "@expo/vector-icons";
import { type StyleProp, type ViewStyle } from "react-native";

type IconSymbolName =
  | "house.fill"
  | "paperplane.fill"
  | "chevron.left.forwardslash.chevron.right";

const iconMap: Record<IconSymbolName, keyof typeof Ionicons.glyphMap> = {
  "house.fill": "home",
  "paperplane.fill": "paper-plane",
  "chevron.left.forwardslash.chevron.right": "code-slash",
};

type IconSymbolProps = {
  name: IconSymbolName;
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
};

export function IconSymbol({ name, size = 24, color, style }: IconSymbolProps) {
  return (
    <Ionicons name={iconMap[name]} size={size} color={color} style={style} />
  );
}
