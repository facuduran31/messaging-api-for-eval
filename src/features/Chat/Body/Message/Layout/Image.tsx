import React, { useMemo } from "react";
import { Image, StyleSheet, View } from "react-native";

import { config } from "../../../../../api/config";
import { Text } from "../../../../../components/Text/Text";
import { ThemedView } from "../../../../../components/ThemedView/ThemedView";
import { getChatEventPropertyById } from "../../../../../redux/chat/chat.selector";
import { useAppSelector } from "../../../../../redux/hooks";

type Props = {
  id: string;
};

function ImageLayout({ id }: Props) {
  const imageUrl = useAppSelector(getChatEventPropertyById(id, "imageUrl"));

  const resolvedUri = useMemo(() => {
    if (!imageUrl) return undefined;

    if (imageUrl.startsWith("/")) {
      return `${config.socketUrl}${imageUrl}`;
    }

    return imageUrl;
  }, [imageUrl]);

  if (!resolvedUri) {
    return (
      <ThemedView style={styles.container}>
        <Text style={styles.missing}>Imagen no disponible</Text>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <View style={styles.imageWrapper}>
        <Image source={{ uri: resolvedUri }} style={styles.image} />
      </View>
    </ThemedView>
  );
}

export default React.memo(ImageLayout);

const styles = StyleSheet.create({
  container: {
    gap: 6,
    alignSelf: "flex-start",
    maxWidth: "85%",
  },
  imageWrapper: {
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#eee",
  },
  image: {
    width: 240,
    height: 240,
  },
  missing: {
    fontSize: 13,
    opacity: 0.7,
  },
});
