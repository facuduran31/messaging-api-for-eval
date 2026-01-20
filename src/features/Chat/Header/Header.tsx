import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React from "react";
import { Button, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ThemedView } from "../../../components/ThemedView/ThemedView";
import { Color } from "../../../constants/colors";
import Avatar from "./Avatar";
import Data from "./Data";

function Header() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const handleLogout = async () => {
    await AsyncStorage.removeItem("token");
    router.replace("/");
  };

  return (
    <ThemedView
      style={[
        styles.headerContainer,
        { paddingTop: insets.top + 8, height: 80 + insets.top },
      ]}
    >
      <Avatar />
      <Button title="Logout" onPress={handleLogout} />
      <Data />
    </ThemedView>
  );
}

export default React.memo(Header);

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    width: "100%",
    backgroundColor: Color.PRIMARY_500,
    height: 80,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
});
