import { Linking, Pressable, type PressableProps } from "react-native";

type ExternalLinkProps = PressableProps & {
  href: string;
};

export function ExternalLink({ href, onPress, ...props }: ExternalLinkProps) {
  return (
    <Pressable
      {...props}
      onPress={async (event) => {
        onPress?.(event);
        await Linking.openURL(href);
      }}
    />
  );
}
